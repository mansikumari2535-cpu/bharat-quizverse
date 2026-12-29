import type { Lang } from '../types/bharat.ts';

export type AssistantToolIntent =
  | 'math'
  | 'unit-conversion'
  | 'currency'
  | 'weather'
  | 'date-time'
  | 'dictionary'
  | 'fact'
  | 'creative';

export interface AssistantToolSource {
  title: string;
  url: string;
  kind: 'web' | 'guide';
  domain?: string;
}

export interface AssistantToolResult {
  intent: AssistantToolIntent;
  searchQuery: string;
  reply: string;
  sources: AssistantToolSource[];
  searchedWeb: boolean;
}

// ---------------------------------------------------------------------------
// Formatting helpers
// ---------------------------------------------------------------------------

function formatNum(value: number, maxDecimals = 6): string {
  if (!Number.isFinite(value)) return String(value);
  if (Math.abs(value) >= 1e12 || (Math.abs(value) > 0 && Math.abs(value) < 1e-6)) {
    return value.toExponential(4).replace(/\.?0+e/, 'e');
  }
  const rounded = Number(value.toFixed(maxDecimals));
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: maxDecimals,
  }).format(rounded);
}

function fetchWithTimeout(url: string, timeoutMs = 5500): Promise<Response> {
  if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
    return fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
  }
  return fetch(url);
}

// ---------------------------------------------------------------------------
// 1. Safe Recursive-Descent Math & Scientific Calculator (NO eval / Function)
// ---------------------------------------------------------------------------

type MathToken =
  | { type: 'num'; value: number }
  | { type: 'op'; value: '+' | '-' | '*' | '/' | '%' | '^' }
  | { type: 'paren'; value: '(' | ')' }
  | { type: 'ident'; value: string }
  | { type: 'comma' }
  | { type: 'fact' }
  | { type: 'deg' };

const MATH_CONSTANTS: Record<string, number> = {
  pi: Math.PI,
  π: Math.PI,
  e: Math.E,
};

const MATH_FUNCTIONS: Record<string, (...args: number[]) => number> = {
  sqrt: (x) => Math.sqrt(x),
  cbrt: (x) => Math.cbrt(x),
  abs: (x) => Math.abs(x),
  sin: (x) => Math.sin(x),
  cos: (x) => Math.cos(x),
  tan: (x) => Math.tan(x),
  asin: (x) => Math.asin(x),
  acos: (x) => Math.acos(x),
  atan: (x) => Math.atan(x),
  log: (x) => Math.log10(x),
  log10: (x) => Math.log10(x),
  ln: (x) => Math.log(x),
  exp: (x) => Math.exp(x),
  round: (x) => Math.round(x),
  floor: (x) => Math.floor(x),
  ceil: (x) => Math.ceil(x),
  pow: (a, b) => Math.pow(a, b),
  min: (...xs) => Math.min(...xs),
  max: (...xs) => Math.max(...xs),
};

function factorial(n: number): number {
  if (!Number.isFinite(n) || n < 0 || Math.floor(n) !== n || n > 170) {
    throw new Error('Factorial requires a non-negative integer ≤ 170.');
  }
  let res = 1;
  for (let i = 2; i <= n; i += 1) res *= i;
  return res;
}

function tokenizeMath(input: string): MathToken[] | null {
  const normalized = input
    .replace(/[×✕]/g, '*')
    .replace(/[÷]/g, '/')
    .replace(/[−–—]/g, '-')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/√\s*/g, 'sqrt ')
    .replace(/(\d),(\d{3})/g, '$1$2')
    .trim();

  if (!normalized || normalized.length > 140) return null;

  const tokens: MathToken[] = [];
  let i = 0;

  while (i < normalized.length) {
    const ch = normalized[i];
    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }
    if (ch === '°') {
      tokens.push({ type: 'deg' });
      i += 1;
      continue;
    }
    if (ch === '!') {
      tokens.push({ type: 'fact' });
      i += 1;
      continue;
    }
    if (ch === ',') {
      tokens.push({ type: 'comma' });
      i += 1;
      continue;
    }
    if (ch === '(' || ch === ')') {
      tokens.push({ type: 'paren', value: ch });
      i += 1;
      continue;
    }
    if (ch === '+' || ch === '-' || ch === '*' || ch === '/' || ch === '%' || ch === '^') {
      tokens.push({ type: 'op', value: ch });
      i += 1;
      continue;
    }
    if (ch === 'π') {
      tokens.push({ type: 'ident', value: 'pi' });
      i += 1;
      continue;
    }
    if (/\d/.test(ch) || (ch === '.' && /\d/.test(normalized[i + 1] ?? ''))) {
      let numStr = '';
      while (i < normalized.length && /[\d.]/.test(normalized[i])) {
        numStr += normalized[i];
        i += 1;
      }
      const value = Number(numStr);
      if (!Number.isFinite(value)) return null;
      tokens.push({ type: 'num', value });
      continue;
    }
    if (/[a-zA-Z]/.test(ch)) {
      let ident = '';
      while (i < normalized.length && /[a-zA-Z0-9]/.test(normalized[i])) {
        ident += normalized[i];
        i += 1;
      }
      const lower = ident.toLowerCase();
      if (lower === 'x' && tokens.length > 0) {
        const prev = tokens[tokens.length - 1];
        if (prev.type === 'num' || prev.type === 'paren') {
          tokens.push({ type: 'op', value: '*' });
          continue;
        }
      }
      if (lower === 'deg' || lower === 'degree' || lower === 'degrees') {
        tokens.push({ type: 'deg' });
        continue;
      }
      if (lower === 'mod') {
        tokens.push({ type: 'op', value: '%' });
        continue;
      }
      if (lower === 'plus') {
        tokens.push({ type: 'op', value: '+' });
        continue;
      }
      if (lower === 'minus') {
        tokens.push({ type: 'op', value: '-' });
        continue;
      }
      if (lower === 'times' || lower === 'multiplied') {
        tokens.push({ type: 'op', value: '*' });
        continue;
      }
      if (lower === 'divided') {
        tokens.push({ type: 'op', value: '/' });
        continue;
      }
      if (lower === 'by' && tokens.length > 0 && tokens[tokens.length - 1].type === 'op') {
        continue;
      }
      if (!(lower in MATH_CONSTANTS) && !(lower in MATH_FUNCTIONS)) {
        return null;
      }
      tokens.push({ type: 'ident', value: lower });
      continue;
    }
    return null;
  }

  return tokens.length > 0 ? tokens : null;
}

export function evaluateMathExpression(expr: string): number | null {
  const tokens = tokenizeMath(expr);
  if (!tokens) return null;

  let pos = 0;
  const peek = () => tokens[pos];
  const consume = () => tokens[pos++];

  function parseExpression(): number {
    let left = parseTerm();
    while (peek()?.type === 'op') {
      const op = (peek() as { value: string }).value;
      if (op === '+') {
        consume();
        left += parseTerm();
      } else if (op === '-') {
        consume();
        left -= parseTerm();
      } else {
        break;
      }
    }
    return left;
  }

  function parseTerm(): number {
    let left = parseUnary();
    while (true) {
      const next = peek();
      if (next?.type === 'op' && (next.value === '*' || next.value === '/' || next.value === '%')) {
        consume();
        const right = parseUnary();
        if (next.value === '*') left *= right;
        else if (next.value === '/') {
          if (right === 0) throw new Error('DIV_ZERO');
          left /= right;
        } else {
          if (right === 0) throw new Error('DIV_ZERO');
          left %= right;
        }
      } else if (
        next &&
        (next.type === 'paren' && next.value === '(' || next.type === 'ident')
      ) {
        // Implicit multiplication: 2(3+4), 5pi, 2sqrt(9)
        left *= parseUnary();
      } else {
        break;
      }
    }
    return left;
  }

  function parseUnary(): number {
    const next = peek();
    if (next?.type === 'op' && next.value === '+') {
      consume();
      return parseUnary();
    }
    if (next?.type === 'op' && next.value === '-') {
      consume();
      return -parseUnary();
    }
    return parsePower();
  }

  function parsePower(): number {
    const base = parsePostfix();
    const next = peek();
    if (next?.type === 'op' && next.value === '^') {
      consume();
      const exponent = parseUnary();
      return Math.pow(base, exponent);
    }
    return base;
  }

  function parsePostfix(): number {
    let value = parsePrimary();
    while (true) {
      const next = peek();
      if (next?.type === 'fact') {
        consume();
        value = factorial(value);
      } else if (next?.type === 'deg') {
        consume();
        value = (value * Math.PI) / 180;
      } else {
        break;
      }
    }
    return value;
  }

  function parsePrimary(): number {
    const tok = peek();
    if (!tok) throw new Error('UNEXPECTED_END');

    if (tok.type === 'num') {
      consume();
      return tok.value;
    }

    if (tok.type === 'paren' && tok.value === '(') {
      consume();
      const val = parseExpression();
      const close = consume();
      if (!close || close.type !== 'paren' || close.value !== ')') {
        throw new Error('UNMATCHED_PAREN');
      }
      return val;
    }

    if (tok.type === 'ident') {
      consume();
      if (tok.value in MATH_CONSTANTS) {
        return MATH_CONSTANTS[tok.value];
      }
      if (tok.value in MATH_FUNCTIONS) {
        const args: number[] = [];
        if (peek()?.type === 'paren' && (peek() as { value: string }).value === '(') {
          consume();
          args.push(parseExpression());
          while (peek()?.type === 'comma') {
            consume();
            args.push(parseExpression());
          }
          const close = consume();
          if (!close || close.type !== 'paren' || close.value !== ')') {
            throw new Error('UNMATCHED_PAREN');
          }
        } else {
          // Support shorthand like `sqrt 144` or `sin 30°`
          args.push(parsePostfix());
        }
        return MATH_FUNCTIONS[tok.value](...args);
      }
    }

    throw new Error('INVALID_TOKEN');
  }

  try {
    const result = parseExpression();
    if (pos !== tokens.length || !Number.isFinite(result)) {
      return null;
    }
    return result;
  } catch {
    return null;
  }
}

function solveSimpleLinearEquation(raw: string): { expr: string; x: number; steps: string } | null {
  const cleaned = raw
    .replace(/^(?:please\s+)?(?:solve|find\s+x\s+(?:for|in)|हल\s*करें|हल\s*करो)\s*[:\-]?\s*/i, '')
    .replace(/\s+/g, '')
    .toLowerCase();

  const eqParts = cleaned.split('=');
  if (eqParts.length !== 2 || !eqParts[0].includes('x')) return null;

  const left = eqParts[0];
  const rightVal = evaluateMathExpression(eqParts[1]);
  if (rightVal === null) return null;

  // Match ax + b or ax - b or b + ax
  const match = left.match(/^([+-]?\d*\.?\d*)x([+-]\d+\.?\d*)?$/);
  if (!match) return null;

  const aStr = match[1];
  const a = aStr === '' || aStr === '+' ? 1 : aStr === '-' ? -1 : Number(aStr);
  const b = match[2] ? Number(match[2]) : 0;
  if (!Number.isFinite(a) || a === 0 || !Number.isFinite(b)) return null;

  const x = (rightVal - b) / a;
  if (!Number.isFinite(x)) return null;

  const steps = `${formatNum(a)}x = ${formatNum(rightVal)} ${b >= 0 ? '-' : '+'} ${formatNum(Math.abs(b))} = ${formatNum(rightVal - b)} → x = ${formatNum(x)}`;
  return { expr: `${eqParts[0]} = ${eqParts[1]}`, x, steps };
}

export function trySolveMathOrStats(rawQuery: string, lang: Lang): AssistantToolResult | null {
  const trimmed = rawQuery.trim();
  if (!trimmed) return null;

  // A. Percentage queries: "25% of 480", "15% tip on 1200", "480 का 25%"
  const pctEn = trimmed.match(
    /(?:what(?:'s| is)\s+|calculate\s+|find\s+)?(\d+(?:\.\d+)?)\s*%\s*(?:of|tip\s+on|discount\s+on)\s*(\d+(?:,\d{3})*(?:\.\d+)?)/i,
  );
  const pctHi = trimmed.match(/(\d+(?:,\d{3})*(?:\.\d+)?)\s*का\s*(\d+(?:\.\d+)?)\s*%/);
  if (pctEn || pctHi) {
    const pct = Number(pctEn ? pctEn[1] : pctHi![2]);
    const base = Number((pctEn ? pctEn[2] : pctHi![1]).replace(/,/g, ''));
    if (Number.isFinite(pct) && Number.isFinite(base)) {
      const value = (pct / 100) * base;
      const isTip = /tip/i.test(trimmed);
      const isDiscount = /discount/i.test(trimmed);
      let extra = '';
      if (isTip) {
        extra =
          lang === 'hi'
            ? `\n• **टिप सहित कुल राशि:** ${formatNum(base + value)}`
            : `\n• **Total with tip:** ${formatNum(base + value)}`;
      } else if (isDiscount) {
        extra =
          lang === 'hi'
            ? `\n• **छूट के बाद अंतिम मूल्य:** ${formatNum(base - value)}`
            : `\n• **Final price after discount:** ${formatNum(base - value)}`;
      }
      return {
        intent: 'math',
        searchQuery: trimmed,
        searchedWeb: false,
        sources: [],
        reply:
          lang === 'hi'
            ? `**गणना परिणाम**\n• ${formatNum(base)} का ${formatNum(pct)}% = **${formatNum(value)}**${extra}\n• सूत्र: (${formatNum(pct)} ÷ 100) × ${formatNum(base)}`
            : `**Calculation Result**\n• ${formatNum(pct)}% of ${formatNum(base)} = **${formatNum(value)}**${extra}\n• Formula: (${formatNum(pct)} ÷ 100) × ${formatNum(base)}`,
      };
    }
  }

  // B. Simple linear equations: "solve 2x + 6 = 14"
  if (/x/i.test(trimmed) && trimmed.includes('=')) {
    const solved = solveSimpleLinearEquation(trimmed);
    if (solved) {
      return {
        intent: 'math',
        searchQuery: solved.expr,
        searchedWeb: false,
        sources: [],
        reply:
          lang === 'hi'
            ? `**समीकरण हल**\n• समीकरण: \`${solved.expr}\`\n• उत्तर: **x = ${formatNum(solved.x)}**\n• चरण: ${solved.steps}`
            : `**Equation Solver**\n• Equation: \`${solved.expr}\`\n• Answer: **x = ${formatNum(solved.x)}**\n• Steps: ${solved.steps}`,
      };
    }
  }

  // C. Stats: average/mean/sum/median of list
  const statsMatch = trimmed.match(
    /(?:calculate|find|what(?:'s| is)(?:\s+the)?\s+)?\b(average|mean|sum|total|median|औसत|योग|माध्यिका)\b\s+(?:of\s+)?([-\d.,\s]+)/i,
  );
  if (statsMatch) {
    const op = statsMatch[1].toLowerCase();
    const nums = statsMatch[2]
      .split(/[\s,]+/)
      .map((s) => Number(s))
      .filter((n) => Number.isFinite(n));
    if (nums.length >= 2) {
      const sum = nums.reduce((a, b) => a + b, 0);
      const mean = sum / nums.length;
      const sorted = [...nums].sort((a, b) => a - b);
      const mid = Math.floor(sorted.length / 2);
      const median =
        sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
      let mainLabel = 'Average';
      let mainValue = mean;
      if (op === 'sum' || op === 'total' || op === 'योग') {
        mainLabel = lang === 'hi' ? 'योग' : 'Sum';
        mainValue = sum;
      } else if (op === 'median' || op === 'माध्यिका') {
        mainLabel = lang === 'hi' ? 'माध्यिका' : 'Median';
        mainValue = median;
      } else {
        mainLabel = lang === 'hi' ? 'औसत' : 'Average';
      }
      return {
        intent: 'math',
        searchQuery: trimmed,
        searchedWeb: false,
        sources: [],
        reply:
          lang === 'hi'
            ? `**सांख्यिकी गणना (${nums.length} संख्याएँ)**\n• **${mainLabel}:** ${formatNum(mainValue)}\n• योग: ${formatNum(sum)} · औसत: ${formatNum(mean)} · माध्यिका: ${formatNum(median)}`
            : `**Stats Result (${nums.length} numbers)**\n• **${mainLabel}:** ${formatNum(mainValue)}\n• Sum: ${formatNum(sum)} · Mean: ${formatNum(mean)} · Median: ${formatNum(median)}`,
      };
    }
  }

  // D. Natural wording for roots / powers / factorial
  const sqrtPhrase = trimmed.match(/(?:square\s*root\s+of|वर्गमूल)\s*(\d+(?:\.\d+)?)/i);
  if (sqrtPhrase) {
    const n = Number(sqrtPhrase[1]);
    if (Number.isFinite(n) && n >= 0) {
      return {
        intent: 'math',
        searchQuery: `sqrt(${n})`,
        searchedWeb: false,
        sources: [],
        reply:
          lang === 'hi'
            ? `**गणना परिणाम**\n• √${formatNum(n)} = **${formatNum(Math.sqrt(n))}**`
            : `**Calculation Result**\n• √${formatNum(n)} = **${formatNum(Math.sqrt(n))}**`,
      };
    }
  }

  const cbrtPhrase = trimmed.match(/(?:cube\s*root\s+of|घनमूल)\s*(-?\d+(?:\.\d+)?)/i);
  if (cbrtPhrase) {
    const n = Number(cbrtPhrase[1]);
    if (Number.isFinite(n)) {
      return {
        intent: 'math',
        searchQuery: `cbrt(${n})`,
        searchedWeb: false,
        sources: [],
        reply:
          lang === 'hi'
            ? `**गणना परिणाम**\n• ∛${formatNum(n)} = **${formatNum(Math.cbrt(n))}**`
            : `**Calculation Result**\n• ∛${formatNum(n)} = **${formatNum(Math.cbrt(n))}**`,
      };
    }
  }

  const factPhrase = trimmed.match(/(?:factorial\s+of\s+(\d+)|(\d+)\s*(?:का\s*फैक्टोरियल|factorial))/i);
  if (factPhrase) {
    const n = Number(factPhrase[1] || factPhrase[2]);
    if (Number.isInteger(n) && n >= 0 && n <= 170) {
      return {
        intent: 'math',
        searchQuery: `${n}!`,
        searchedWeb: false,
        sources: [],
        reply:
          lang === 'hi'
            ? `**गणना परिणाम**\n• ${n}! = **${formatNum(factorial(n), 0)}**`
            : `**Calculation Result**\n• ${n}! = **${formatNum(factorial(n), 0)}**`,
      };
    }
  }

  // E. Direct arithmetic / scientific expression (strip common prefixes)
  const stripped = trimmed
    .replace(
      /^(?:please\s+|can you\s+|could you\s+)?(?:calculate|compute|evaluate|solve|what(?:'s|\s+is)|how much is|find|हिसाब\s*करो|गणना\s*करें)\s*[:\-]?\s*/i,
      '',
    )
    .replace(/\?+$/, '')
    .replace(/=$/, '')
    .trim();

  // Only treat as math if it contains a digit or math constant AND at least one operator/function/!
  const looksLikeMathExpr =
    /[\dπ]/.test(stripped) &&
    /[+\-*/^%×÷!√²³]|sqrt|cbrt|sin|cos|tan|log|ln|exp|abs|round|floor|ceil/i.test(stripped) &&
    !/\b(weather|forecast|convert|define|meaning|time|date|day|festival|capital|who|where|when|why|movie|song|recipe|poem|joke)\b/i.test(
      stripped,
    );

  // Skip bare year ranges like "1947-1950" if query is clearly non-math text
  const isBareDateLike = /^\d{4}-\d{1,2}-\d{1,2}$/.test(stripped);

  if (looksLikeMathExpr && !isBareDateLike) {
    const result = evaluateMathExpression(stripped);
    if (result !== null) {
      return {
        intent: 'math',
        searchQuery: stripped,
        searchedWeb: false,
        sources: [],
        reply:
          lang === 'hi'
            ? `**गणना परिणाम**\n• \`${stripped}\` = **${formatNum(result)}**`
            : `**Calculation Result**\n• \`${stripped}\` = **${formatNum(result)}**`,
      };
    }
  }

  return null;
}

// ---------------------------------------------------------------------------
// 2. Unit Conversion (Offline, Deterministic)
// ---------------------------------------------------------------------------

type UnitCategory = 'length' | 'weight' | 'speed' | 'area' | 'data' | 'time';

interface UnitDef {
  category: UnitCategory;
  toBase: number;
  labelEn: string;
  labelHi: string;
}

const UNITS: Record<string, UnitDef> = {
  // Length (base: meter)
  m: { category: 'length', toBase: 1, labelEn: 'm', labelHi: 'मीटर' },
  meter: { category: 'length', toBase: 1, labelEn: 'm', labelHi: 'मीटर' },
  meters: { category: 'length', toBase: 1, labelEn: 'm', labelHi: 'मीटर' },
  km: { category: 'length', toBase: 1000, labelEn: 'km', labelHi: 'किमी' },
  kilometer: { category: 'length', toBase: 1000, labelEn: 'km', labelHi: 'किमी' },
  kilometers: { category: 'length', toBase: 1000, labelEn: 'km', labelHi: 'किमी' },
  किमी: { category: 'length', toBase: 1000, labelEn: 'km', labelHi: 'किमी' },
  cm: { category: 'length', toBase: 0.01, labelEn: 'cm', labelHi: 'सेमी' },
  mm: { category: 'length', toBase: 0.001, labelEn: 'mm', labelHi: 'मिमी' },
  mi: { category: 'length', toBase: 1609.344, labelEn: 'miles', labelHi: 'मील' },
  mile: { category: 'length', toBase: 1609.344, labelEn: 'miles', labelHi: 'मील' },
  miles: { category: 'length', toBase: 1609.344, labelEn: 'miles', labelHi: 'मील' },
  मील: { category: 'length', toBase: 1609.344, labelEn: 'miles', labelHi: 'मील' },
  ft: { category: 'length', toBase: 0.3048, labelEn: 'ft', labelHi: 'फीट' },
  foot: { category: 'length', toBase: 0.3048, labelEn: 'ft', labelHi: 'फीट' },
  feet: { category: 'length', toBase: 0.3048, labelEn: 'ft', labelHi: 'फीट' },
  in: { category: 'length', toBase: 0.0254, labelEn: 'inches', labelHi: 'इंच' },
  inch: { category: 'length', toBase: 0.0254, labelEn: 'inches', labelHi: 'इंच' },
  inches: { category: 'length', toBase: 0.0254, labelEn: 'inches', labelHi: 'इंच' },
  yd: { category: 'length', toBase: 0.9144, labelEn: 'yards', labelHi: 'गज' },
  yard: { category: 'length', toBase: 0.9144, labelEn: 'yards', labelHi: 'गज' },
  yards: { category: 'length', toBase: 0.9144, labelEn: 'yards', labelHi: 'गज' },

  // Weight (base: kg)
  kg: { category: 'weight', toBase: 1, labelEn: 'kg', labelHi: 'किग्रा' },
  kilogram: { category: 'weight', toBase: 1, labelEn: 'kg', labelHi: 'किग्रा' },
  kilograms: { category: 'weight', toBase: 1, labelEn: 'kg', labelHi: 'किग्रा' },
  किग्रा: { category: 'weight', toBase: 1, labelEn: 'kg', labelHi: 'किग्रा' },
  g: { category: 'weight', toBase: 0.001, labelEn: 'g', labelHi: 'ग्राम' },
  gram: { category: 'weight', toBase: 0.001, labelEn: 'g', labelHi: 'ग्राम' },
  grams: { category: 'weight', toBase: 0.001, labelEn: 'g', labelHi: 'ग्राम' },
  mg: { category: 'weight', toBase: 1e-6, labelEn: 'mg', labelHi: 'मिलीग्राम' },
  lb: { category: 'weight', toBase: 0.45359237, labelEn: 'lb', labelHi: 'पाउंड' },
  lbs: { category: 'weight', toBase: 0.45359237, labelEn: 'lb', labelHi: 'पाउंड' },
  pound: { category: 'weight', toBase: 0.45359237, labelEn: 'lb', labelHi: 'पाउंड' },
  pounds: { category: 'weight', toBase: 0.45359237, labelEn: 'lb', labelHi: 'पाउंड' },
  oz: { category: 'weight', toBase: 0.028349523125, labelEn: 'oz', labelHi: 'औंस' },
  ton: { category: 'weight', toBase: 1000, labelEn: 'metric tons', labelHi: 'टन' },
  tons: { category: 'weight', toBase: 1000, labelEn: 'metric tons', labelHi: 'टन' },

  // Speed (base: m/s)
  'km/h': { category: 'speed', toBase: 1 / 3.6, labelEn: 'km/h', labelHi: 'किमी/घंटा' },
  kmh: { category: 'speed', toBase: 1 / 3.6, labelEn: 'km/h', labelHi: 'किमी/घंटा' },
  kmph: { category: 'speed', toBase: 1 / 3.6, labelEn: 'km/h', labelHi: 'किमी/घंटा' },
  mph: { category: 'speed', toBase: 0.44704, labelEn: 'mph', labelHi: 'मील/घंटा' },
  'm/s': { category: 'speed', toBase: 1, labelEn: 'm/s', labelHi: 'मी/से' },

  // Area (base: sq meter)
  sqm: { category: 'area', toBase: 1, labelEn: 'sq m', labelHi: 'वर्ग मीटर' },
  sqft: { category: 'area', toBase: 0.09290304, labelEn: 'sq ft', labelHi: 'वर्ग फीट' },
  acre: { category: 'area', toBase: 4046.8564224, labelEn: 'acres', labelHi: 'एकड़' },
  acres: { category: 'area', toBase: 4046.8564224, labelEn: 'acres', labelHi: 'एकड़' },
  hectare: { category: 'area', toBase: 10000, labelEn: 'hectares', labelHi: 'हेक्टेयर' },
  hectares: { category: 'area', toBase: 10000, labelEn: 'hectares', labelHi: 'हेक्टेयर' },

  // Data (base: MB, binary 1024)
  kb: { category: 'data', toBase: 1 / 1024, labelEn: 'KB', labelHi: 'KB' },
  mb: { category: 'data', toBase: 1, labelEn: 'MB', labelHi: 'MB' },
  gb: { category: 'data', toBase: 1024, labelEn: 'GB', labelHi: 'GB' },
  tb: { category: 'data', toBase: 1024 * 1024, labelEn: 'TB', labelHi: 'TB' },

  // Time (base: second)
  s: { category: 'time', toBase: 1, labelEn: 'seconds', labelHi: 'सेकंड' },
  sec: { category: 'time', toBase: 1, labelEn: 'seconds', labelHi: 'सेकंड' },
  seconds: { category: 'time', toBase: 1, labelEn: 'seconds', labelHi: 'सेकंड' },
  min: { category: 'time', toBase: 60, labelEn: 'minutes', labelHi: 'मिनट' },
  mins: { category: 'time', toBase: 60, labelEn: 'minutes', labelHi: 'मिनट' },
  minutes: { category: 'time', toBase: 60, labelEn: 'minutes', labelHi: 'मिनट' },
  hr: { category: 'time', toBase: 3600, labelEn: 'hours', labelHi: 'घंटे' },
  hrs: { category: 'time', toBase: 3600, labelEn: 'hours', labelHi: 'घंटे' },
  hour: { category: 'time', toBase: 3600, labelEn: 'hours', labelHi: 'घंटे' },
  hours: { category: 'time', toBase: 3600, labelEn: 'hours', labelHi: 'घंटे' },
  day: { category: 'time', toBase: 86400, labelEn: 'days', labelHi: 'दिन' },
  days: { category: 'time', toBase: 86400, labelEn: 'days', labelHi: 'दिन' },
  week: { category: 'time', toBase: 604800, labelEn: 'weeks', labelHi: 'सप्ताह' },
  weeks: { category: 'time', toBase: 604800, labelEn: 'weeks', labelHi: 'सप्ताह' },
};

function normalizeTempUnit(unit: string): 'c' | 'f' | 'k' | null {
  const clean = unit.replace(/°/g, '').toLowerCase();
  if (clean === 'c' || clean === 'celsius' || clean === 'centigrade') return 'c';
  if (clean === 'f' || clean === 'fahrenheit') return 'f';
  if (clean === 'k' || clean === 'kelvin') return 'k';
  return null;
}

export function tryUnitConversion(rawQuery: string, lang: Lang): AssistantToolResult | null {
  const match = rawQuery
    .trim()
    .match(
      /(?:convert\s+|what(?:'s| is)\s+)?(-?\d+(?:,\d{3})*(?:\.\d+)?)\s*(°?[a-zA-Z/]+|किमी|मील|किग्रा)\s*(?:to|in|into|में|को)\s*(°?[a-zA-Z/]+|किमी|मील|किग्रा)\b/i,
    );
  if (!match) return null;

  const amount = Number(match[1].replace(/,/g, ''));
  if (!Number.isFinite(amount)) return null;

  const rawFrom = match[2];
  const rawTo = match[3];

  const tFrom = normalizeTempUnit(rawFrom);
  const tTo = normalizeTempUnit(rawTo);
  if (tFrom && tTo) {
    let celsius = amount;
    if (tFrom === 'f') celsius = ((amount - 32) * 5) / 9;
    else if (tFrom === 'k') celsius = amount - 273.15;

    let result = celsius;
    if (tTo === 'f') result = (celsius * 9) / 5 + 32;
    else if (tTo === 'k') result = celsius + 273.15;

    const unitSym = (u: 'c' | 'f' | 'k') => (u === 'k' ? 'K' : `°${u.toUpperCase()}`);
    return {
      intent: 'unit-conversion',
      searchQuery: `${amount} ${rawFrom} to ${rawTo}`,
      searchedWeb: false,
      sources: [],
      reply:
        lang === 'hi'
          ? `**तापमान रूपांतरण**\n• ${formatNum(amount)} ${unitSym(tFrom)} = **${formatNum(result, 2)} ${unitSym(tTo)}**`
          : `**Temperature Conversion**\n• ${formatNum(amount)} ${unitSym(tFrom)} = **${formatNum(result, 2)} ${unitSym(tTo)}**`,
    };
  }

  const fromDef = UNITS[rawFrom.toLowerCase()];
  const toDef = UNITS[rawTo.toLowerCase()];
  if (!fromDef || !toDef || fromDef.category !== toDef.category) {
    return null;
  }

  const converted = (amount * fromDef.toBase) / toDef.toBase;
  const fromLabel = lang === 'hi' ? fromDef.labelHi : fromDef.labelEn;
  const toLabel = lang === 'hi' ? toDef.labelHi : toDef.labelEn;
  return {
    intent: 'unit-conversion',
    searchQuery: `${amount} ${rawFrom} to ${rawTo}`,
    searchedWeb: false,
    sources: [],
    reply:
      lang === 'hi'
        ? `**इकाई रूपांतरण**\n• ${formatNum(amount)} ${fromLabel} = **${formatNum(converted, 4)} ${toLabel}**`
        : `**Unit Conversion**\n• ${formatNum(amount)} ${fromLabel} = **${formatNum(converted, 4)} ${toLabel}**`,
  };
}

// ---------------------------------------------------------------------------
// 3. Live Currency Conversion (Frankfurter API — Free, Keyless, CORS-enabled)
// ---------------------------------------------------------------------------

const CURRENCY_ALIASES: Record<string, string> = {
  inr: 'INR',
  rupee: 'INR',
  rupees: 'INR',
  rs: 'INR',
  'रुपये': 'INR',
  'रुपया': 'INR',
  usd: 'USD',
  dollar: 'USD',
  dollars: 'USD',
  'डॉलर': 'USD',
  eur: 'EUR',
  euro: 'EUR',
  euros: 'EUR',
  'यूरो': 'EUR',
  gbp: 'GBP',
  pound: 'GBP',
  pounds: 'GBP',
  jpy: 'JPY',
  yen: 'JPY',
  aud: 'AUD',
  cad: 'CAD',
  sgd: 'SGD',
  chf: 'CHF',
  cny: 'CNY',
  yuan: 'CNY',
};

export async function tryCurrencyConversion(
  rawQuery: string,
  lang: Lang,
  disableRemoteFetch = false,
): Promise<AssistantToolResult | null> {
  const match = rawQuery
    .trim()
    .match(
      /(?:convert\s+|what(?:'s| is)\s+)?(\d+(?:,\d{3})*(?:\.\d+)?)\s*([a-zA-Z]{3}|rupees?|dollars?|euros?|pounds?|yen|yuan|rs|डॉलर|रुपये|रुपया|यूरो)\s*(?:to|in|into|में)\s*([a-zA-Z]{3}|rupees?|dollars?|euros?|pounds?|yen|yuan|rs|डॉलर|रुपये|रुपया|यूरो)\b/i,
    );
  if (!match) return null;

  const amount = Number(match[1].replace(/,/g, ''));
  const from = CURRENCY_ALIASES[match[2].toLowerCase()];
  const to = CURRENCY_ALIASES[match[3].toLowerCase()];

  if (!Number.isFinite(amount) || amount <= 0 || !from || !to || from === to) {
    return null;
  }

  // Note: avoid colliding with weight "pound" when converting kg/g to lb
  if ((match[2].toLowerCase() === 'pound' || match[3].toLowerCase() === 'pound') && /kg|gram|oz/i.test(rawQuery)) {
    return null;
  }

  if (disableRemoteFetch) return null;

  try {
    const endpoint = `https://api.frankfurter.app/latest?amount=${encodeURIComponent(String(amount))}&from=${from}&to=${to}`;
    const res = await fetchWithTimeout(endpoint, 4500);
    if (!res.ok) return null;
    const data = (await res.json()) as {
      date?: string;
      rates?: Record<string, number>;
    };
    const converted = data.rates?.[to];
    if (typeof converted !== 'number') return null;
    const unitRate = converted / amount;
    return {
      intent: 'currency',
      searchQuery: `${amount} ${from} to ${to}`,
      searchedWeb: true,
      sources: [
        {
          title: 'Frankfurter Exchange Rates (ECB)',
          url: 'https://www.frankfurter.app/',
          kind: 'web',
          domain: 'frankfurter.app',
        },
      ],
      reply:
        lang === 'hi'
          ? `**लाइव मुद्रा रूपांतरण**\n• ${formatNum(amount, 2)} ${from} = **${formatNum(converted, 2)} ${to}**\n• दर: 1 ${from} = ${formatNum(unitRate, 4)} ${to}${data.date ? ` (तिथि: ${data.date})` : ''}`
          : `**Live Currency Conversion**\n• ${formatNum(amount, 2)} ${from} = **${formatNum(converted, 2)} ${to}**\n• Rate: 1 ${from} = ${formatNum(unitRate, 4)} ${to}${data.date ? ` (as of ${data.date})` : ''}`,
    };
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// 4. Live Weather & 5-Day Forecast (Open-Meteo — Free, Keyless, CORS-enabled)
// ---------------------------------------------------------------------------

const WMO_WEATHER_LABELS: Record<number, { en: string; hi: string }> = {
  0: { en: '☀️ Clear sky', hi: '☀️ साफ आसमान' },
  1: { en: '🌤️ Mainly clear', hi: '🌤️ अधिकतर साफ' },
  2: { en: '⛅ Partly cloudy', hi: '⛅ आंशिक बादल' },
  3: { en: '☁️ Overcast', hi: '☁️ घने बादल' },
  45: { en: '🌫️ Foggy', hi: '🌫️ कोहरा' },
  48: { en: '🌫️ Rime fog', hi: '🌫️ घना कोहरा' },
  51: { en: '🌦️ Light drizzle', hi: '🌦️ हल्की बूंदाबांदी' },
  53: { en: '🌦️ Moderate drizzle', hi: '🌦️ मध्यम बूंदाबांदी' },
  55: { en: '🌧️ Dense drizzle', hi: '🌧️ तेज बूंदाबांदी' },
  61: { en: '🌧️ Slight rain', hi: '🌧️ हल्की बारिश' },
  63: { en: '🌧️ Moderate rain', hi: '🌧️ मध्यम बारिश' },
  65: { en: '🌧️ Heavy rain', hi: '🌧️ भारी बारिश' },
  71: { en: '❄️ Light snow', hi: '❄️ हल्की बर्फबारी' },
  73: { en: '❄️ Moderate snow', hi: '❄️ मध्यम बर्फबारी' },
  75: { en: '❄️ Heavy snow', hi: '❄️ भारी बर्फबारी' },
  80: { en: '🌦️ Light rain showers', hi: '🌦️ हल्की बौछारें' },
  81: { en: '🌧️ Rain showers', hi: '🌧️ बारिश की बौछारें' },
  82: { en: '⛈️ Heavy rain showers', hi: '⛈️ तेज बारिश की बौछारें' },
  95: { en: '⛈️ Thunderstorm', hi: '⛈️ गरज-चमक के साथ आंधी' },
  96: { en: '⛈️ Thunderstorm with hail', hi: '⛈️ ओलावृष्टि व आंधी' },
  99: { en: '⛈️ Severe thunderstorm', hi: '⛈️ भीषण तूफान व ओलावृष्टि' },
};

export function extractWeatherCity(rawQuery: string): string | null {
  const trimmed = rawQuery.trim();
  const isWeatherQuery =
    /\b(weather|forecast|temperature|temp|rain|raining|humidity|wind|sunny|cloudy|snow|monsoon)\b|(मौसम|तापमान|बारिश|बरसात|आंधी|धूप|पूर्वानुमान)/i.test(
      trimmed,
    );
  if (!isWeatherQuery) return null;

  // Avoid matching general knowledge questions like "what causes rain" or "why do monsoons happen"
  if (/\b(what causes|why does|why do|define|meaning of|history of|explain)\b/i.test(trimmed)) {
    return null;
  }

  // Hindi: "दिल्ली का मौसम" / "मुंबई में बारिश"
  const hiMatch = trimmed.match(/^(.+?)\s*(?:का|की|के|में)\s*(?:मौसम|तापमान|बारिश|बरसात|पूर्वानुमान)/);
  if (hiMatch?.[1]?.trim()) {
    return hiMatch[1].trim().replace(/^(आज|कल|अभी|कृपया)\s+/g, '').trim();
  }

  // English: "weather in Mumbai tomorrow", "5 day forecast for New Delhi"
  const enInMatch = trimmed.match(
    /\b(?:in|for|at|of)\s+([A-Za-z\s.'-]{2,45}?)(?:\s+(?:today|tomorrow|tonight|now|this week|next week|for \d+ days|please|forecast|weather|right now)|\?|$)/i,
  );
  if (enInMatch?.[1]?.trim()) {
    return enInMatch[1].trim();
  }

  // Leading city: "Mumbai weather", "Tokyo forecast"
  const leadMatch = trimmed.match(
    /^([A-Za-z\s.'-]{2,35}?)\s+(?:weather|forecast|temperature|temp)\b/i,
  );
  if (leadMatch?.[1]?.trim() && !/^(what|how|is|today|tomorrow|current|live|my|the|local)$/i.test(leadMatch[1].trim())) {
    return leadMatch[1].trim();
  }

  // Bare "weather" with no city → default cleanly to empty string so caller can prompt user
  return '';
}

export async function tryWeatherForecast(
  rawQuery: string,
  lang: Lang,
  disableRemoteFetch = false,
): Promise<AssistantToolResult | null> {
  const city = extractWeatherCity(rawQuery);
  if (city === null) return null;

  if (!city) {
    return {
      intent: 'weather',
      searchQuery: 'weather',
      searchedWeb: false,
      sources: [],
      reply:
        lang === 'hi'
          ? 'लाइव मौसम और 5-दिन का पूर्वानुमान जानने के लिए शहर का नाम लिखें — जैसे: **"दिल्ली का मौसम"** या **"weather in Mumbai"**।'
          : 'Tell me a city name for live weather and a 5-day forecast — for example: **"weather in Delhi"**, **"will it rain in Mumbai tomorrow"**, or **"Tokyo forecast"**.',
    };
  }

  if (disableRemoteFetch) return null;

  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=${lang === 'hi' ? 'hi' : 'en'}&format=json`;
    const geoRes = await fetchWithTimeout(geoUrl, 4500);
    if (!geoRes.ok) return null;

    const geoData = (await geoRes.json()) as {
      results?: Array<{
        name: string;
        country?: string;
        admin1?: string;
        latitude: number;
        longitude: number;
        timezone?: string;
      }>;
    };
    const place = geoData.results?.[0];
    if (!place) {
      return {
        intent: 'weather',
        searchQuery: city,
        searchedWeb: true,
        sources: [],
        reply:
          lang === 'hi'
            ? `"${city}" शहर मौसम सेवा में नहीं मिला। कृपया स्पष्ट शहर का नाम लिखें (जैसे: **New Delhi**, **Jaipur**, **Mumbai**, **London**)।`
            : `I could not find **"${city}"** on Open-Meteo. Please try a full city name (for example: **New Delhi**, **Bengaluru**, **Jaipur**, or **London**).`,
      };
    }

    const forecastUrl =
      `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}` +
      `&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
      `&forecast_days=5&timezone=auto`;
    const wxRes = await fetchWithTimeout(forecastUrl, 5000);
    if (!wxRes.ok) return null;

    const wxData = (await wxRes.json()) as {
      current?: {
        temperature_2m: number;
        apparent_temperature: number;
        relative_humidity_2m: number;
        weather_code: number;
        wind_speed_10m: number;
      };
      daily?: {
        time: string[];
        weather_code: number[];
        temperature_2m_max: number[];
        temperature_2m_min: number[];
        precipitation_probability_max?: number[];
      };
    };

    const current = wxData.current;
    const daily = wxData.daily;
    if (!current || !daily?.time?.length) return null;

    const locationLabel = [place.name, place.admin1, place.country].filter(Boolean).join(', ');
    const curCondition =
      WMO_WEATHER_LABELS[current.weather_code]?.[lang] ??
      (lang === 'hi' ? 'सामान्य मौसम' : 'Current conditions');
    const curF = (current.temperature_2m * 9) / 5 + 32;

    const forecastLines = daily.time.slice(0, 5).map((isoDate, idx) => {
      const dt = new Date(`${isoDate}T00:00:00Z`);
      const dayLabel =
        idx === 0
          ? lang === 'hi'
            ? 'आज'
            : 'Today'
          : idx === 1
            ? lang === 'hi'
              ? 'कल'
              : 'Tomorrow'
            : new Intl.DateTimeFormat(lang === 'hi' ? 'hi-IN' : 'en-IN', {
                weekday: 'short',
                day: 'numeric',
                month: 'short',
                timeZone: 'UTC',
              }).format(dt);
      const cond = WMO_WEATHER_LABELS[daily.weather_code[idx]]?.[lang] ?? '';
      const minT = Math.round(daily.temperature_2m_min[idx]);
      const maxT = Math.round(daily.temperature_2m_max[idx]);
      const rainPct = daily.precipitation_probability_max?.[idx];
      const rainNote =
        typeof rainPct === 'number'
          ? lang === 'hi'
            ? ` · बारिश ${rainPct}%`
            : ` · Rain ${rainPct}%`
          : '';
      return `• **${dayLabel}:** ${minT}°–${maxT}°C · ${cond}${rainNote}`;
    });

    const header =
      lang === 'hi'
        ? `**${locationLabel} — लाइव मौसम व 5-दिन का पूर्वानुमान**\n• **अभी:** ${Math.round(current.temperature_2m)}°C (${Math.round(curF)}°F) · ${curCondition}\n• महसूस: ${Math.round(current.apparent_temperature)}°C · नमी: ${Math.round(current.relative_humidity_2m)}% · हवा: ${Math.round(current.wind_speed_10m)} km/h`
        : `**${locationLabel} — Live Weather & 5-Day Forecast**\n• **Now:** ${Math.round(current.temperature_2m)}°C (${Math.round(curF)}°F) · ${curCondition}\n• Feels like: ${Math.round(current.apparent_temperature)}°C · Humidity: ${Math.round(current.relative_humidity_2m)}% · Wind: ${Math.round(current.wind_speed_10m)} km/h`;

    return {
      intent: 'weather',
      searchQuery: locationLabel,
      searchedWeb: true,
      sources: [
        {
          title: 'Open-Meteo Live Weather Forecast',
          url: `https://open-meteo.com/en/docs`,
          kind: 'web',
          domain: 'open-meteo.com',
        },
      ],
      reply: `${header}\n\n${forecastLines.join('\n')}`,
    };
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// 5. World Clock, Date & Day Math
// ---------------------------------------------------------------------------

const CITY_TIMEZONES: Array<{ aliases: string[]; tz: string; labelEn: string; labelHi: string }> = [
  { aliases: ['india', 'ist', 'delhi', 'new delhi', 'mumbai', 'bengaluru', 'bangalore', 'kolkata', 'chennai', 'jaipur', 'भारत', 'दिल्ली', 'मुंबई'], tz: 'Asia/Kolkata', labelEn: 'India (IST)', labelHi: 'भारत (IST)' },
  { aliases: ['london', 'uk', 'england', 'gmt', 'लंदन'], tz: 'Europe/London', labelEn: 'London (UK)', labelHi: 'लंदन (UK)' },
  { aliases: ['new york', 'nyc', 'est', 'usa', 'us east', 'न्यूयॉर्क'], tz: 'America/New_York', labelEn: 'New York (ET)', labelHi: 'न्यूयॉर्क (ET)' },
  { aliases: ['los angeles', 'la', 'san francisco', 'california', 'pst'], tz: 'America/Los_Angeles', labelEn: 'Los Angeles (PT)', labelHi: 'लॉस एंजेलिस (PT)' },
  { aliases: ['tokyo', 'japan', 'jst', 'टोक्यो', 'जापान'], tz: 'Asia/Tokyo', labelEn: 'Tokyo (Japan)', labelHi: 'टोक्यो (जापान)' },
  { aliases: ['dubai', 'uae', 'abu dhabi', 'दुबई'], tz: 'Asia/Dubai', labelEn: 'Dubai (UAE)', labelHi: 'दुबई (UAE)' },
  { aliases: ['singapore', 'सिंगापुर'], tz: 'Asia/Singapore', labelEn: 'Singapore', labelHi: 'सिंगापुर' },
  { aliases: ['sydney', 'australia', 'सिडनी'], tz: 'Australia/Sydney', labelEn: 'Sydney (Australia)', labelHi: 'सिडनी (ऑस्ट्रेलिया)' },
  { aliases: ['paris', 'france', 'पेरिस'], tz: 'Europe/Paris', labelEn: 'Paris (France)', labelHi: 'पेरिस (फ़्रांस)' },
  { aliases: ['berlin', 'germany'], tz: 'Europe/Berlin', labelEn: 'Berlin (Germany)', labelHi: 'बर्लिन (जर्मनी)' },
  { aliases: ['toronto', 'canada'], tz: 'America/Toronto', labelEn: 'Toronto (Canada)', labelHi: 'टोरंटो (कनाडा)' },
];

export function tryDateOrWorldTime(rawQuery: string, lang: Lang, now = new Date()): AssistantToolResult | null {
  const lower = rawQuery.trim().toLowerCase();

  // Age calculator: "age if born in 2002"
  const ageMatch = lower.match(/(?:born\s+in|birth\s+year|उम्र.*?(?:जन्म))\s*(\d{4})/);
  if (ageMatch) {
    const birthYear = Number(ageMatch[1]);
    const currentYear = now.getUTCFullYear();
    if (birthYear >= 1900 && birthYear <= currentYear) {
      const approxAge = currentYear - birthYear;
      return {
        intent: 'date-time',
        searchQuery: rawQuery,
        searchedWeb: false,
        sources: [],
        reply:
          lang === 'hi'
            ? `**आयु गणना**\n• यदि आपका जन्म **${birthYear}** में हुआ है, तो ${currentYear} में आपकी उम्र लगभग **${approxAge - 1}–${approxAge} वर्ष** होगी (जन्मदिन हो जाने पर ${approxAge} वर्ष)।`
            : `**Age Calculation**\n• If born in **${birthYear}**, you turn **${approxAge}** in ${currentYear} (currently **${approxAge - 1}–${approxAge} years old** depending on whether your birthday has passed).`,
      };
    }
  }

  // Days between two ISO dates
  const betweenMatch = lower.match(
    /days?\s+between\s+(\d{4}-\d{2}-\d{2})\s+(?:and|to)\s+(\d{4}-\d{2}-\d{2})/,
  );
  if (betweenMatch) {
    const a = new Date(`${betweenMatch[1]}T00:00:00Z`).getTime();
    const b = new Date(`${betweenMatch[2]}T00:00:00Z`).getTime();
    if (!Number.isNaN(a) && !Number.isNaN(b)) {
      const days = Math.abs(Math.round((b - a) / 86_400_000));
      return {
        intent: 'date-time',
        searchQuery: `${betweenMatch[1]} to ${betweenMatch[2]}`,
        searchedWeb: false,
        sources: [],
        reply:
          lang === 'hi'
            ? `**तिथि अंतर**\n• ${betweenMatch[1]} और ${betweenMatch[2]} के बीच **${days} दिन** (${formatNum(days / 7, 1)} सप्ताह) हैं।`
            : `**Date Difference**\n• There are **${days} days** (${formatNum(days / 7, 1)} weeks) between ${betweenMatch[1]} and ${betweenMatch[2]}.`,
      };
    }
  }

  // Day of week for specific ISO date
  const dayOfIso = lower.match(/(?:what\s+day\s+(?:is|was|will be)\s+|weekday\s+of\s+)(\d{4}-\d{2}-\d{2})/);
  if (dayOfIso) {
    const dt = new Date(`${dayOfIso[1]}T00:00:00Z`);
    if (!Number.isNaN(dt.getTime())) {
      const formatted = new Intl.DateTimeFormat(lang === 'hi' ? 'hi-IN' : 'en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(dt);
      return {
        intent: 'date-time',
        searchQuery: dayOfIso[1],
        searchedWeb: false,
        sources: [],
        reply:
          lang === 'hi'
            ? `**दिन की जानकारी**\n• \`${dayOfIso[1]}\` को **${formatted}** है।`
            : `**Calendar Lookup**\n• \`${dayOfIso[1]}\` falls on **${formatted}**.`,
      };
    }
  }

  // Current time in a city / world clock
  const isTimeQuery =
    /\b(what time is it|current time|time in|time now)\b|(कितने बजे|अभी क्या समय|समय क्या है)/i.test(lower);
  if (isTimeQuery) {
    const matchedCity =
      CITY_TIMEZONES.find((c) => c.aliases.some((alias) => lower.includes(alias))) ?? CITY_TIMEZONES[0];
    const timeStr = new Intl.DateTimeFormat(lang === 'hi' ? 'hi-IN' : 'en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
      weekday: 'long',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: matchedCity.tz,
    }).format(now);
    const label = lang === 'hi' ? matchedCity.labelHi : matchedCity.labelEn;
    return {
      intent: 'date-time',
      searchQuery: label,
      searchedWeb: false,
      sources: [],
      reply:
        lang === 'hi'
          ? `**वर्तमान समय — ${label}**\n• **${timeStr}**`
          : `**Current Time — ${label}**\n• **${timeStr}**`,
    };
  }

  // Today's date
  const isTodayDateQuery =
    /\b(what(?:'s| is) today(?:'s)? date|what day is today|today'?s date)\b|(आज की तारीख|आज कौन सा दिन है)/i.test(
      lower,
    );
  if (isTodayDateQuery) {
    const dateStr = new Intl.DateTimeFormat(lang === 'hi' ? 'hi-IN' : 'en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'Asia/Kolkata',
    }).format(now);
    return {
      intent: 'date-time',
      searchQuery: 'today date',
      searchedWeb: false,
      sources: [],
      reply:
        lang === 'hi'
          ? `**आज की तिथि (IST)**\n• **${dateStr}**`
          : `**Today's Date (IST)**\n• **${dateStr}**`,
    };
  }

  return null;
}

// ---------------------------------------------------------------------------
// 6. Dictionary Lookup (Free Dictionary API — Free, Keyless, CORS-enabled)
// ---------------------------------------------------------------------------

export async function tryDictionaryLookup(
  rawQuery: string,
  lang: Lang,
  disableRemoteFetch = false,
): Promise<AssistantToolResult | null> {
  const match = rawQuery
    .trim()
    .match(
      /^(?:please\s+)?(?:define|definition\s+of|meaning\s+of|what\s+does\s+(.+?)\s+mean|synonyms?\s+(?:of|for)|antonyms?\s+(?:of|for))\s*([a-zA-Z-]{2,32})?\??$/i,
    );
  if (!match) return null;

  const word = (match[1] || match[2] || '').trim().toLowerCase();
  if (!word || word.includes(' ') || disableRemoteFetch) return null;

  try {
    const res = await fetchWithTimeout(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`,
      4500,
    );
    if (!res.ok) return null;

    const entries = (await res.json()) as Array<{
      word?: string;
      phonetic?: string;
      meanings?: Array<{
        partOfSpeech?: string;
        definitions?: Array<{ definition?: string; example?: string }>;
        synonyms?: string[];
        antonyms?: string[];
      }>;
    }>;
    const entry = entries[0];
    if (!entry?.meanings?.length) return null;

    const firstMeaning = entry.meanings[0];
    const defs = (firstMeaning.definitions ?? []).slice(0, 2);
    const syns = Array.from(
      new Set(entry.meanings.flatMap((m) => m.synonyms ?? [])),
    ).slice(0, 5);
    const ants = Array.from(
      new Set(entry.meanings.flatMap((m) => m.antonyms ?? [])),
    ).slice(0, 5);

    const lines: string[] = [
      `**${entry.word ?? word}**${entry.phonetic ? ` \`${entry.phonetic}\`` : ''}${
        firstMeaning.partOfSpeech ? ` · *${firstMeaning.partOfSpeech}*` : ''
      }`,
    ];
    for (const d of defs) {
      if (d.definition) {
        lines.push(`• ${d.definition}`);
      }
      if (d.example) {
        lines.push(`  _Example:_ "${d.example}"`);
      }
    }
    if (syns.length > 0) {
      lines.push(
        lang === 'hi'
          ? `• **समानार्थी (Synonyms):** ${syns.join(', ')}`
          : `• **Synonyms:** ${syns.join(', ')}`,
      );
    }
    if (ants.length > 0) {
      lines.push(
        lang === 'hi'
          ? `• **विलोम (Antonyms):** ${ants.join(', ')}`
          : `• **Antonyms:** ${ants.join(', ')}`,
      );
    }

    return {
      intent: 'dictionary',
      searchQuery: word,
      searchedWeb: true,
      sources: [
        {
          title: `Dictionary Entry: ${entry.word ?? word}`,
          url: `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`,
          kind: 'web',
          domain: 'wiktionary.org',
        },
      ],
      reply: lines.join('\n'),
    };
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// 7. Live Wikidata Structured Fact Engine (CEO, President, PM, Capital, etc.)
//    Works keylessly in BOTH Node.js & browser via CORS origin=*
// ---------------------------------------------------------------------------

interface WikidataPropertySpec {
  pattern: RegExp;
  hiPattern?: RegExp;
  property: string;
  fallbackProperty?: string;
  labelEn: string;
  labelHi: string;
  valueType: 'entity' | 'quantity' | 'date' | 'url';
}

const WIKIDATA_FACT_SPECS: WikidataPropertySpec[] = [
  {
    pattern: /(?:who(?:'s|\s+is|\s+was)(?:\s+the)?|current|name\s+of(?:\s+the)?)\s+ceo\s+(?:of|for|at)\s+(.+)/i,
    hiPattern: /^(.+?)\s*(?:के|का|की)\s*(?:सीईओ|CEO)\s*(?:कौन|क्या)/i,
    property: 'P169',
    fallbackProperty: 'P1037',
    labelEn: 'CEO',
    labelHi: 'सीईओ (CEO)',
    valueType: 'entity',
  },
  {
    pattern: /(?:ceo|chief\s+executive(?:\s+officer)?)\s+(?:of|for|at)\s+(.+)/i,
    property: 'P169',
    fallbackProperty: 'P1037',
    labelEn: 'CEO',
    labelHi: 'सीईओ (CEO)',
    valueType: 'entity',
  },
  {
    pattern: /(?:who(?:'s|\s+is)(?:\s+the)?|current)\s+(?:president|king|queen|monarch|head\s+of\s+state)\s+(?:of|for)\s+(.+)/i,
    hiPattern: /^(.+?)\s*(?:के|का|की)\s*राष्ट्रपति\s*(?:कौन)/i,
    property: 'P35',
    labelEn: 'President / Head of State',
    labelHi: 'राष्ट्रपति / राष्ट्राध्यक्ष',
    valueType: 'entity',
  },
  {
    pattern: /(?:president|head\s+of\s+state)\s+(?:of|for)\s+(.+)/i,
    property: 'P35',
    labelEn: 'President / Head of State',
    labelHi: 'राष्ट्रपति / राष्ट्राध्यक्ष',
    valueType: 'entity',
  },
  {
    pattern: /(?:who(?:'s|\s+is)(?:\s+the)?|current)\s+(?:prime\s+minister|pm|chancellor|head\s+of\s+government)\s+(?:of|for)\s+(.+)/i,
    hiPattern: /^(.+?)\s*(?:के|का|की)\s*(?:प्रधानमंत्री|पीएम|PM)\s*(?:कौन)/i,
    property: 'P6',
    labelEn: 'Prime Minister / Head of Government',
    labelHi: 'प्रधानमंत्री / शासनाध्यक्ष',
    valueType: 'entity',
  },
  {
    pattern: /(?:prime\s+minister|pm)\s+(?:of|for)\s+(.+)/i,
    property: 'P6',
    labelEn: 'Prime Minister / Head of Government',
    labelHi: 'प्रधानमंत्री / शासनाध्यक्ष',
    valueType: 'entity',
  },
  {
    pattern: /(?:who\s+founded|who\s+(?:is|are)(?:\s+the)?\s+founders?\s+of|founders?\s+of|who\s+created)\s+(.+)/i,
    hiPattern: /^(.+?)\s*(?:के|का|की)?\s*संस्थापक\s*(?:कौन)/i,
    property: 'P112',
    fallbackProperty: 'P170',
    labelEn: 'Founder',
    labelHi: 'संस्थापक',
    valueType: 'entity',
  },
  {
    pattern: /(?:who\s+(?:is|was)(?:\s+the)?\s+(?:chairperson|chairman|chair)|chair(?:person|man)\s+of)\s+(.+)/i,
    property: 'P488',
    labelEn: 'Chairperson',
    labelHi: 'अध्यक्ष',
    valueType: 'entity',
  },
  {
    pattern: /(?:what(?:'s|\s+is)(?:\s+the)?\s+)?capital(?:\s+city)?\s+(?:of|for)\s+(.+)/i,
    hiPattern: /^(.+?)\s*(?:की|का)\s*राजधानी\s*(?:क्या|कौन)/i,
    property: 'P36',
    labelEn: 'Capital',
    labelHi: 'राजधानी',
    valueType: 'entity',
  },
  {
    pattern: /(?:what(?:'s|\s+is)(?:\s+the)?\s+)?currency\s+(?:of|for|in)\s+(.+)/i,
    hiPattern: /^(.+?)\s*(?:की|का)\s*मुद्रा\s*(?:क्या|कौन)/i,
    property: 'P38',
    labelEn: 'Currency',
    labelHi: 'मुद्रा',
    valueType: 'entity',
  },
  {
    pattern: /(?:what(?:'s|\s+is)(?:\s+the)?\s+)?population\s+(?:of|for|in)\s+(.+)/i,
    hiPattern: /^(.+?)\s*(?:की|का)\s*जनसंख्या\s*(?:क्या|कितनी)/i,
    property: 'P1082',
    labelEn: 'Population',
    labelHi: 'जनसंख्या',
    valueType: 'quantity',
  },
  {
    pattern: /(?:when\s+was\s+(.+?)\s+(?:born|dob)|birthday\s+of\s+(.+)|date\s+of\s+birth\s+of\s+(.+))/i,
    hiPattern: /^(.+?)\s*का\s*जन्म\s*कब/i,
    property: 'P569',
    labelEn: 'Date of Birth',
    labelHi: 'जन्म तिथि',
    valueType: 'date',
  },
  {
    pattern: /(?:when\s+was\s+(.+?)\s+(?:founded|established|created|formed|started))/i,
    hiPattern: /^(.+?)\s*की\s*स्थापना\s*कब/i,
    property: 'P571',
    labelEn: 'Founded',
    labelHi: 'स्थापना',
    valueType: 'date',
  },
  {
    pattern: /(?:who\s+wrote|author\s+of)\s+(.+)/i,
    hiPattern: /^(.+?)\s*(?:के|का|की)\s*लेखक\s*(?:कौन)/i,
    property: 'P50',
    labelEn: 'Author',
    labelHi: 'लेखक',
    valueType: 'entity',
  },
  {
    pattern: /(?:who\s+directed|director\s+of)\s+(.+)/i,
    property: 'P57',
    labelEn: 'Director',
    labelHi: 'निर्देशक',
    valueType: 'entity',
  },
  {
    pattern: /(?:where\s+is\s+(?:the\s+)?headquarters?\s+of|hq\s+of|headquarters?\s+of)\s+(.+)/i,
    hiPattern: /^(.+?)\s*का\s*मुख्यालय\s*कहाँ/i,
    property: 'P159',
    labelEn: 'Headquarters',
    labelHi: 'मुख्यालय',
    valueType: 'entity',
  },
  {
    pattern: /(?:official\s+website\s+(?:of|for)|website\s+(?:of|for))\s+(.+)/i,
    property: 'P856',
    labelEn: 'Official Website',
    labelHi: 'आधिकारिक वेबसाइट',
    valueType: 'url',
  },
];

function normalizeEntitySpelling(raw: string): string {
  const cleaned = raw
    .replace(/[?.!,"'“”’]+$/g, '')
    .replace(/^(?:the|a|an)\s+/i, '')
    .replace(/\b(?:now|today|currently|right now|at present|in 2026|please)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  const aliasMap: Record<string, string> = {
    'open ai': 'OpenAI',
    'openai': 'OpenAI',
    'chat gpt': 'ChatGPT',
    'space x': 'SpaceX',
    'usa': 'United States',
    'us': 'United States',
    'u s': 'United States',
    'u.s.': 'United States',
    'u.s.a.': 'United States',
    'america': 'United States',
    'uk': 'United Kingdom',
    'u.k.': 'United Kingdom',
    'uae': 'United Arab Emirates',
    'भारत': 'India',
    'अमेरिका': 'United States',
    'ओपनएआई': 'OpenAI',
    'गूगल': 'Google',
    'एप्पल': 'Apple',
    'माइक्रोसॉफ्ट': 'Microsoft',
    'राजस्थान': 'Rajasthan',
  };
  return aliasMap[cleaned.toLowerCase()] ?? cleaned;
}

interface WikidataClaim {
  rank?: 'preferred' | 'normal' | 'deprecated';
  mainsnak?: {
    datavalue?: {
      type?: string;
      value?: unknown;
    };
  };
  qualifiers?: {
    P582?: unknown[]; // end time
    P580?: Array<{ datavalue?: { value?: { time?: string } } }>; // start time
    P585?: Array<{ datavalue?: { value?: { time?: string } } }>; // point in time
  };
}

function selectActiveClaims(claims: WikidataClaim[]): WikidataClaim[] {
  const nonDeprecated = claims.filter((c) => c.rank !== 'deprecated' && c.mainsnak?.datavalue);
  if (nonDeprecated.length === 0) return [];

  // Prefer active officeholders/CEOs (no end time P582)
  const active = nonDeprecated.filter((c) => !c.qualifiers?.P582 || c.qualifiers.P582.length === 0);
  const pool = active.length > 0 ? active : nonDeprecated;

  // Sort by preferred rank first, then newest start time / point in time
  return [...pool].sort((a, b) => {
    const rankScore = (r?: string) => (r === 'preferred' ? 2 : r === 'normal' ? 1 : 0);
    const diffRank = rankScore(b.rank) - rankScore(a.rank);
    if (diffRank !== 0) return diffRank;
    const dateOf = (c: WikidataClaim) =>
      c.qualifiers?.P580?.[0]?.datavalue?.value?.time ||
      c.qualifiers?.P585?.[0]?.datavalue?.value?.time ||
      '';
    return dateOf(b).localeCompare(dateOf(a));
  });
}

function formatWikidataTime(rawTime: string, lang: Lang): string {
  const m = rawTime.match(/^\+?(-?\d+)-(\d{2})-(\d{2})/);
  if (!m) return rawTime;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (month === 0 || day === 0) return String(year);
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (Number.isNaN(dt.getTime())) return String(year);
  return new Intl.DateTimeFormat(lang === 'hi' ? 'hi-IN' : 'en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
}

export function parseWikidataFactIntent(
  rawQuery: string,
): { spec: WikidataPropertySpec; entityName: string } | null {
  const trimmed = rawQuery.trim();
  for (const spec of WIKIDATA_FACT_SPECS) {
    const hiMatch = spec.hiPattern ? trimmed.match(spec.hiPattern) : null;
    if (hiMatch?.[1]?.trim()) {
      return { spec, entityName: normalizeEntitySpelling(hiMatch[1]) };
    }
    const enMatch = trimmed.match(spec.pattern);
    if (enMatch) {
      const captured = enMatch[1] || enMatch[2] || enMatch[3] || '';
      const entityName = normalizeEntitySpelling(captured);
      if (entityName.length >= 2) {
        return { spec, entityName };
      }
    }
  }
  return null;
}

export async function tryWikidataFactAnswer(
  rawQuery: string,
  lang: Lang,
  disableRemoteFetch = false,
): Promise<AssistantToolResult | null> {
  const parsed = parseWikidataFactIntent(rawQuery);
  if (!parsed || disableRemoteFetch) return null;

  const { spec, entityName } = parsed;
  const corsParam = typeof window !== 'undefined' ? '&origin=*' : '';

  try {
    // Step 1: Search Wikidata entity ID
    const searchUrl = `https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(entityName)}&language=en&limit=3&format=json${corsParam}`;
    const searchRes = await fetchWithTimeout(searchUrl, 4500);
    if (!searchRes.ok) return null;
    const searchData = (await searchRes.json()) as {
      search?: Array<{ id?: string; label?: string; description?: string }>;
    };
    const topMatches = searchData.search ?? [];
    if (topMatches.length === 0 || !topMatches[0].id) return null;

    // Step 2: Fetch claims for top 3 candidate entities and pick first one containing our property
    const candidateIds = topMatches.map((m) => m.id).filter(Boolean).join('|');
    const entUrl = `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${encodeURIComponent(candidateIds)}&props=claims|labels|descriptions&languages=${lang}|en&format=json${corsParam}`;
    const entRes = await fetchWithTimeout(entUrl, 5000);
    if (!entRes.ok) return null;
    const entData = (await entRes.json()) as {
      entities?: Record<
        string,
        {
          id: string;
          labels?: Record<string, { value?: string }>;
          descriptions?: Record<string, { value?: string }>;
          claims?: Record<string, WikidataClaim[]>;
        }
      >;
    };

    let chosenEntity: NonNullable<typeof entData.entities>[string] | null = null;
    let activeClaims: WikidataClaim[] = [];
    for (const candidate of topMatches) {
      const entity = candidate.id ? entData.entities?.[candidate.id] : undefined;
      if (!entity?.claims) continue;
      const primary = selectActiveClaims(entity.claims[spec.property] ?? []);
      if (primary.length > 0) {
        chosenEntity = entity;
        activeClaims = primary;
        break;
      }
      if (spec.fallbackProperty) {
        const fb = selectActiveClaims(entity.claims[spec.fallbackProperty] ?? []);
        if (fb.length > 0) {
          chosenEntity = entity;
          activeClaims = fb;
          break;
        }
      }
    }

    if (!chosenEntity || activeClaims.length === 0) return null;

    const entityLabel =
      chosenEntity.labels?.[lang]?.value ||
      chosenEntity.labels?.en?.value ||
      entityName;
    const propLabel = lang === 'hi' ? spec.labelHi : spec.labelEn;

    let answerText = '';
    const extraSources: AssistantToolSource[] = [
      {
        title: `Wikidata: ${entityLabel}`,
        url: `https://www.wikidata.org/wiki/${chosenEntity.id}`,
        kind: 'web',
        domain: 'wikidata.org',
      },
    ];

    if (spec.valueType === 'entity') {
      const valueIds = activeClaims
        .slice(0, 3)
        .map((c) => {
          const v = c.mainsnak?.datavalue?.value as { id?: string } | undefined;
          return v?.id;
        })
        .filter((id): id is string => Boolean(id));

      if (valueIds.length === 0) return null;
      const lblUrl = `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${encodeURIComponent(valueIds.join('|'))}&props=labels|descriptions&languages=${lang}|en&format=json${corsParam}`;
      const lblRes = await fetchWithTimeout(lblUrl, 4500);
      if (!lblRes.ok) return null;
      const lblData = (await lblRes.json()) as {
        entities?: Record<
          string,
          {
            labels?: Record<string, { value?: string }>;
            descriptions?: Record<string, { value?: string }>;
          }
        >;
      };
      const names = valueIds
        .map((id) => {
          const item = lblData.entities?.[id];
          const lbl = item?.labels?.[lang]?.value || item?.labels?.en?.value;
          const desc = item?.descriptions?.[lang]?.value || item?.descriptions?.en?.value;
          return lbl ? (valueIds.length === 1 && desc ? `**${lbl}** (${desc})` : `**${lbl}**`) : null;
        })
        .filter((s): s is string => Boolean(s));
      if (names.length === 0) return null;
      answerText = names.join(', ');

      // Link to the answer entity's Wikipedia page for deeper reading
      const primaryEnLabel = lblData.entities?.[valueIds[0]]?.labels?.en?.value;
      if (primaryEnLabel) {
        extraSources.unshift({
          title: `${primaryEnLabel} — Wikipedia`,
          url: `https://en.wikipedia.org/wiki/${encodeURIComponent(primaryEnLabel.replace(/\s+/g, '_'))}`,
          kind: 'web',
          domain: 'en.wikipedia.org',
        });
      }
    } else if (spec.valueType === 'quantity') {
      const val = activeClaims[0].mainsnak?.datavalue?.value as { amount?: string } | undefined;
      const num = val?.amount ? Number(val.amount) : NaN;
      if (!Number.isFinite(num)) return null;
      const pointDate = activeClaims[0].qualifiers?.P585?.[0]?.datavalue?.value?.time;
      const dateSuffix = pointDate ? ` (${formatWikidataTime(pointDate, lang)})` : '';
      answerText = `**${formatNum(num, 0)}**${dateSuffix}`;
    } else if (spec.valueType === 'date') {
      const val = activeClaims[0].mainsnak?.datavalue?.value as { time?: string } | undefined;
      if (!val?.time) return null;
      answerText = `**${formatWikidataTime(val.time, lang)}**`;
    } else if (spec.valueType === 'url') {
      const urlVal = String(activeClaims[0].mainsnak?.datavalue?.value ?? '');
      if (!urlVal.startsWith('http://') && !urlVal.startsWith('https://')) return null;
      answerText = `**${urlVal}**`;
    }

    if (!answerText) return null;

    return {
      intent: 'fact',
      searchQuery: `${spec.labelEn} of ${entityLabel}`,
      searchedWeb: true,
      sources: extraSources,
      reply:
        lang === 'hi'
          ? `**${entityLabel} — ${propLabel}**\n• ${answerText}\n\n_स्रोत: Wikidata के नवीनतम सत्यापित रिकॉर्ड से सीधे प्राप्त।_`
          : `**${entityLabel} — ${propLabel}**\n• ${answerText}\n\n_Retrieved live from Wikidata’s active verified record._`,
    };
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// 8. Quick Conversational & Creative Helpers (Jokes, Riddles, Templates)
// ---------------------------------------------------------------------------

const JOKES_EN = [
  "Why did the geography book look so sad? Because it had too many *states* of confusion!",
  'Why do mathematicians love parks? Because of all the natural logs!',
  'What did the zero say to the eight? Nice belt!',
  'Why was six afraid of seven? Because seven eight (ate) nine!',
];

const JOKES_HI = [
  'शिक्षक: बताओ, सबसे पुराना जानवर कौन सा है?\nछात्र: ज़ेबरा सर! क्योंकि वो आज भी ब्लैक एंड व्हाइट है!',
  'गणित के छात्र ने दोस्त से कहा: मेरी जिंदगी तुम्हारे बिना अधूरी है — बिल्कुल बिना π के वृत्त की तरह!',
  'दोस्त: यार, मेरी घड़ी बंद हो गई है।\nदूसरा दोस्त: अरे, भारत में समय रुकता नहीं, सेल बदल ले!',
];

export function tryCreativeHelper(rawQuery: string, lang: Lang): AssistantToolResult | null {
  const lower = rawQuery.trim().toLowerCase();

  if (/\b(tell me a joke|joke please|make me laugh|funny joke)\b|(चुटकुला|जोक सुनाओ|मज़ेदार बात)/i.test(lower)) {
    const list = lang === 'hi' ? JOKES_HI : JOKES_EN;
    const idx = Math.floor(Date.now() / 1000) % list.length;
    return {
      intent: 'creative',
      searchQuery: 'joke',
      searchedWeb: false,
      sources: [],
      reply: lang === 'hi' ? `**एक हल्का-फुल्का चुटकुला**\n${list[idx]}` : `**Quick Joke**\n${list[idx]}`,
    };
  }

  if (/\b(tell me a riddle|riddle)\b|(पहेली सुनाओ|पहेली बताओ)/i.test(lower)) {
    return {
      intent: 'creative',
      searchQuery: 'riddle',
      searchedWeb: false,
      sources: [],
      reply:
        lang === 'hi'
          ? '**पहेली**\nऐसी कौन सी चीज़ है जो बिना पाँव के भागती है और लौटकर कभी नहीं आती?\n• **उत्तर:** समय!'
          : '**Riddle**\nI have cities, but no houses; mountains, but no trees; and water, but no fish. What am I?\n• **Answer:** A map!',
    };
  }

  if (/\bwrite a (?:short )?(?:poem|haiku)\b|(कविता लिखो)/i.test(lower) && (/\b(india|bharat)\b/i.test(lower) || lower.includes('भारत'))) {
    return {
      intent: 'creative',
      searchQuery: 'poem about India',
      searchedWeb: false,
      sources: [],
      reply:
        lang === 'hi'
          ? '**भारत पर छोटी कविता**\nहिमगिरि से सागर तक फैली,\nरंगों की ये प्यारी धरा।\nविविध स्वरों में एक तराना,\nगौरव से मन जाए भरा।'
          : '**Short Haiku on India**\nColors dance at dawn,\nRivers hum through ancient stone,\nMany songs, one heart.',
    };
  }

  return null;
}

// ---------------------------------------------------------------------------
// Unified Tool Router (runs before general web search)
// ---------------------------------------------------------------------------

export async function runAssistantTool(
  rawQuery: string,
  lang: Lang,
  options?: { disableRemoteFetch?: boolean; now?: Date },
): Promise<AssistantToolResult | null> {
  const disableRemoteFetch = Boolean(options?.disableRemoteFetch);

  // Instant offline deterministic tools first
  const unit = tryUnitConversion(rawQuery, lang);
  if (unit) return unit;

  const math = trySolveMathOrStats(rawQuery, lang);
  if (math) return math;

  const dateTime = tryDateOrWorldTime(rawQuery, lang, options?.now);
  if (dateTime) return dateTime;

  const creative = tryCreativeHelper(rawQuery, lang);
  if (creative) return creative;

  // Live free keyless public APIs (CORS-friendly)
  const currency = await tryCurrencyConversion(rawQuery, lang, disableRemoteFetch);
  if (currency) return currency;

  const weather = await tryWeatherForecast(rawQuery, lang, disableRemoteFetch);
  if (weather) return weather;

  const dictionary = await tryDictionaryLookup(rawQuery, lang, disableRemoteFetch);
  if (dictionary) return dictionary;

  const wikidataFact = await tryWikidataFactAnswer(rawQuery, lang, disableRemoteFetch);
  if (wikidataFact) return wikidataFact;

  return null;
}
