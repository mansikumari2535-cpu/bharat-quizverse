import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const NODE_MODULES_DIR = path.join(ROOT_DIR, 'node_modules');

interface CollectedPackage {
  name: string;
  version: string;
  license: string;
  author: string;
  repository: string;
  homepage: string;
  relDir: string;
  isDirect: boolean;
  isDev: boolean;
  files: Array<{ filename: string; content: string }>;
}

const LICENSE_FILE_REGEX = /^(licen[cs]e|notice|copying|patents|unlicense)(\..*)?$/i;

function normalizeStringField(value: unknown): string {
  if (!value) return '';
  if (typeof value === 'string') return value.trim();
  if (Array.isArray(value)) {
    return value.map(normalizeStringField).filter(Boolean).join(', ');
  }
  if (typeof value === 'object') {
    const obj = value as Record<string, unknown>;
    if (typeof obj.type === 'string') return obj.type.trim();
    if (typeof obj.name === 'string') {
      return obj.email ? `${obj.name} <${obj.email}>` : obj.name;
    }
    if (typeof obj.url === 'string') return obj.url.trim();
  }
  return '';
}

function normalizeRepoUrl(repo: unknown): string {
  if (!repo) return '';
  let raw = '';
  if (typeof repo === 'string') {
    raw = repo;
  } else if (typeof repo === 'object') {
    raw = String((repo as Record<string, unknown>).url ?? '');
  }
  raw = raw.trim();
  if (!raw) return '';
  raw = raw.replace(/^git\+/, '').replace(/\.git$/i, '');
  if (raw.startsWith('git://github.com/')) {
    raw = raw.replace('git://github.com/', 'https://github.com/');
  } else if (raw.startsWith('ssh://git@github.com/')) {
    raw = raw.replace('ssh://git@github.com/', 'https://github.com/');
  } else if (/^[\w.-]+\/[\w.-]+$/.test(raw)) {
    raw = `https://github.com/${raw}`;
  } else if (raw.startsWith('github:')) {
    raw = `https://github.com/${raw.slice('github:'.length)}`;
  }
  return raw;
}

function extractLicenseString(pkg: Record<string, unknown>): string {
  if (pkg.license) {
    const s = normalizeStringField(pkg.license);
    if (s) return s;
  }
  if (pkg.licenses) {
    const s = normalizeStringField(pkg.licenses);
    if (s) return s;
  }
  return 'UNSPECIFIED';
}

function extractFirstCopyrightLine(
  files: Array<{ filename: string; content: string }>,
  author: string,
  license: string,
): string {
  for (const file of files) {
    const lines = file.content.split(/\r?\n/).map((l) => l.trim());
    for (const line of lines) {
      if (
        /^(copyright\s+(\(c\)|©|\d{4}|for\b|by\b|[-–]|hold)|©\s*\d{4})/i.test(line) &&
        !/\[yyyy\]|\[year\]|name of copyright owner/i.test(line)
      ) {
        return line.slice(0, 140);
      }
    }
  }
  return author ? author.slice(0, 140) : `${license} License`;
}

function walkNodeModules(
  dir: string,
  directDeps: Set<string>,
  devDeps: Set<string>,
  collected: CollectedPackage[],
): void {
  if (!fs.existsSync(dir)) return;

  const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
  for (const ent of entries) {
    if (!ent.isDirectory() && !ent.isSymbolicLink()) continue;
    if (ent.name === '.bin' || ent.name === '.vite' || ent.name.startsWith('.')) continue;

    const fullPath = path.join(dir, ent.name);
    if (ent.name.startsWith('@')) {
      walkNodeModules(fullPath, directDeps, devDeps, collected);
      continue;
    }

    const pkgJsonPath = path.join(fullPath, 'package.json');
    if (fs.existsSync(pkgJsonPath)) {
      try {
        const pkg = JSON.parse(fs.readFileSync(pkgJsonPath, 'utf-8')) as Record<string, unknown>;
        const name = String(pkg.name || ent.name);
        const version = String(pkg.version || '0.0.0');
        const license = extractLicenseString(pkg);
        const author = normalizeStringField(pkg.author);
        const repository = normalizeRepoUrl(pkg.repository);
        const homepage = typeof pkg.homepage === 'string' ? pkg.homepage.trim() : '';
        const relDir = path.relative(ROOT_DIR, fullPath).replace(/\\/g, '/');

        const dirFiles = fs
          .readdirSync(fullPath, { withFileTypes: true })
          .filter((f) => f.isFile() && LICENSE_FILE_REGEX.test(f.name))
          .sort((a, b) => a.name.localeCompare(b.name));

        const files: Array<{ filename: string; content: string }> = [];
        for (const f of dirFiles) {
          try {
            const raw = fs.readFileSync(path.join(fullPath, f.name), 'utf-8').trim();
            if (raw) {
              files.push({ filename: f.name, content: raw });
            }
          } catch {
            // Skip unreadable file
          }
        }

        const isTopLevel = relDir === `node_modules/${name}`;
        collected.push({
          name,
          version,
          license,
          author,
          repository,
          homepage,
          relDir,
          isDirect: isTopLevel && directDeps.has(name),
          isDev: isTopLevel && devDeps.has(name),
          files,
        });
      } catch {
        // Ignore malformed package.json
      }
    }

    const nestedModules = path.join(fullPath, 'node_modules');
    if (fs.existsSync(nestedModules)) {
      walkNodeModules(nestedModules, directDeps, devDeps, collected);
    }
  }
}

const SIL_OFL_1_1_TEXT = `SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
(Applies to Google Fonts: Fraunces, Plus Jakarta Sans, Noto Sans Devanagari)
--------------------------------------------------------------------------------
PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting — in part or in whole — any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to endorse or promote products derived from
this Font Software without specific prior written permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed using this same license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created using
the fonts or their derivatives.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY ACTION IN CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
IN THE FONT SOFTWARE.`;

function main() {
  const rootPkg = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'package.json'), 'utf-8')) as {
    name?: string;
    version?: string;
    dependencies?: Record<string, string>;
    devDependencies?: Record<string, string>;
  };

  const directDeps = new Set(Object.keys(rootPkg.dependencies ?? {}));
  const devDeps = new Set(Object.keys(rootPkg.devDependencies ?? {}));

  const collected: CollectedPackage[] = [];
  walkNodeModules(NODE_MODULES_DIR, directDeps, devDeps, collected);

  // Deduplicate exact same (name@version + license + relDir) shouldn't happen, sort deterministically
  collected.sort((a, b) => a.name.localeCompare(b.name) || a.version.localeCompare(b.version));

  const licenseBreakdown: Record<string, number> = {};
  let totalLicenseFiles = 0;
  let packagesWithFiles = 0;
  for (const pkg of collected) {
    licenseBreakdown[pkg.license] = (licenseBreakdown[pkg.license] ?? 0) + 1;
    if (pkg.files.length > 0) {
      packagesWithFiles += 1;
      totalLicenseFiles += pkg.files.length;
    }
  }

  // Locate canonical representative texts from node_modules for MD reference section
  const sampleTexts = new Map<string, { fromPkg: string; text: string }>();
  const targetLicenses = [
    'MIT',
    'Apache-2.0',
    'ISC',
    'BSD-3-Clause',
    'BSD-2-Clause',
    'BlueOak-1.0.0',
    '0BSD',
    'MPL-2.0',
    'CC-BY-4.0',
  ];
  for (const lic of targetLicenses) {
    const match = collected.find((p) => p.license === lic && p.files.some((f) => /licen/i.test(f.filename)));
    if (match) {
      const licFile = match.files.find((f) => /licen/i.test(f.filename))!;
      sampleTexts.set(lic, { fromPkg: `${match.name}@${match.version}`, text: licFile.content });
    }
  }

  // 1. Write /public/THIRD-PARTY-LICENSES.txt (every single license & notice file from node_modules)
  const txtLines: string[] = [
    '================================================================================',
    'BHARAT QUIZVERSE — COMPLETE THIRD-PARTY LICENSES & NOTICES COMPILATION',
    '================================================================================',
    `Project: ${rootPkg.name ?? 'bharat-quizverse'} v${rootPkg.version ?? '1.0.0'}`,
    `Generated: ${new Date().toISOString().slice(0, 10)}`,
    `Installed npm Packages Scanned: ${collected.length}`,
    `Packages with Bundled License/Notice Files: ${packagesWithFiles} (${totalLicenseFiles} files)`,
    'Also includes Google Fonts SIL Open Font License 1.1 and project root MIT notice.',
    '================================================================================',
    '',
    'SECTION A: LICENSE SUMMARY BY SPDX IDENTIFIER',
    '--------------------------------------------------------------------------------',
    ...Object.entries(licenseBreakdown)
      .sort((a, b) => b[1] - a[1])
      .map(([lic, count]) => `  - ${lic.padEnd(18)} : ${count} package(s)`),
    '',
    '================================================================================',
    'SECTION B: WEB FONTS LICENSE (GOOGLE FONTS — SIL OPEN FONT LICENSE 1.1)',
    '================================================================================',
    SIL_OFL_1_1_TEXT,
    '',
    '================================================================================',
    'SECTION C: ALL INSTALLED NPM PACKAGE LICENSES & NOTICES (VERBATIM)',
    '================================================================================',
  ];

  for (const pkg of collected) {
    txtLines.push('');
    txtLines.push('--------------------------------------------------------------------------------');
    txtLines.push(`Package    : ${pkg.name}@${pkg.version}`);
    txtLines.push(`SPDX       : ${pkg.license}`);
    txtLines.push(`Scope      : ${pkg.isDirect ? 'Direct Dependency' : pkg.isDev ? 'Dev Dependency' : 'Transitive Dependency'}`);
    if (pkg.author) txtLines.push(`Author     : ${pkg.author}`);
    if (pkg.repository) txtLines.push(`Repository : ${pkg.repository}`);
    txtLines.push(`Location   : ${pkg.relDir}`);
    if (pkg.files.length === 0) {
      txtLines.push('Notice     : No separate LICENSE/NOTICE file bundled in package tarball;');
      txtLines.push(`             distributed under declared SPDX "${pkg.license}" license in package.json.`);
      if (pkg.license === 'Apache-2.0') {
        txtLines.push('             (See Apache-2.0 text in companion packages e.g. typescript / @firebase/rules-unit-testing or /THIRD-PARTY-LICENSES.md)');
      }
    } else {
      for (const file of pkg.files) {
        txtLines.push(`--- File: ${pkg.relDir}/${file.filename} ---`);
        txtLines.push(file.content);
      }
    }
  }

  fs.mkdirSync(path.join(ROOT_DIR, 'public'), { recursive: true });
  fs.writeFileSync(path.join(ROOT_DIR, 'public', 'THIRD-PARTY-LICENSES.txt'), `${txtLines.join('\n')}\n`, 'utf-8');

  // 2. Write /THIRD-PARTY-LICENSES.md (readable structured index + full license texts)
  const directPackages = collected
    .filter((p) => p.isDirect || p.isDev)
    .sort((a, b) => Number(b.isDirect) - Number(a.isDirect) || a.name.localeCompare(b.name));

  const mdLines: string[] = [
    '# Third-Party Open Source & Content Licenses',
    '',
    'This document catalogs every software dependency, web font, icon set, and public data attribution used by **Bharat QuizVerse**.',
    '',
    `- **Project Source License:** MIT (see [\`LICENSE\`](./LICENSE))`,
    `- **Attribution Notice:** See [\`NOTICE.txt\`](./NOTICE.txt)`,
    `- **Complete Verbatim Archive (all ${totalLicenseFiles} files across ${collected.length} installed npm packages):** [\`public/THIRD-PARTY-LICENSES.txt\`](./public/THIRD-PARTY-LICENSES.txt)`,
    '',
    '---',
    '',
    '## 1. Direct & Development Dependencies (`package.json`)',
    '',
    '| Package | Installed Version | Role | SPDX License | Repository | Notice Files |',
    '| --- | --- | --- | --- | --- | --- |',
  ];

  for (const pkg of directPackages) {
    const role = pkg.isDirect ? 'Runtime' : 'Dev / Build';
    const repoCell = pkg.repository ? `[Source](${pkg.repository})` : pkg.homepage ? `[Home](${pkg.homepage})` : '—';
    const filesCell = pkg.files.length > 0 ? pkg.files.map((f) => `\`${f.filename}\``).join(', ') : '`package.json` SPDX';
    mdLines.push(`| \`${pkg.name}\` | \`${pkg.version}\` | ${role} | \`${pkg.license}\` | ${repoCell} | ${filesCell} |`);
  }

  mdLines.push(
    '',
    '---',
    '',
    `## 2. Full Dependency Tree Summary (${collected.length} Installed Packages)`,
    '',
    '| SPDX License | Installed Package Count | Reference Copy |',
    '| --- | ---: | --- |',
    ...Object.entries(licenseBreakdown)
      .sort((a, b) => b[1] - a[1])
      .map(([lic, count]) => `| \`${lic}\` | ${count} | [See below](#license-${lic.toLowerCase().replace(/[^a-z0-9]+/g, '-')}) |`),
    '| `OFL-1.1` (Google Fonts) | 3 font families | [See below](#license-ofl-1-1) |',
    '',
    '---',
    '',
    '## 3. Canonical License Texts Included',
    '',
  );

  mdLines.push(`<a id="license-ofl-1-1"></a>`);
  mdLines.push('### `OFL-1.1` — SIL Open Font License 1.1 (Fraunces, Plus Jakarta Sans, Noto Sans Devanagari)');
  mdLines.push('');
  mdLines.push('```text');
  mdLines.push(SIL_OFL_1_1_TEXT);
  mdLines.push('```');
  mdLines.push('');

  for (const lic of targetLicenses) {
    const sample = sampleTexts.get(lic);
    if (!sample) continue;
    const anchor = `license-${lic.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    mdLines.push(`<a id="${anchor}"></a>`);
    mdLines.push(`### \`${lic}\` (Representative verbatim copy from \`${sample.fromPkg}\`)`);
    mdLines.push('');
    mdLines.push('```text');
    mdLines.push(sample.text);
    mdLines.push('```');
    mdLines.push('');
  }

  fs.writeFileSync(path.join(ROOT_DIR, 'THIRD-PARTY-LICENSES.md'), `${mdLines.join('\n')}\n`, 'utf-8');

  // 3. Write /src/data/licensesMeta.ts for the in-app bilingual /licenses page
  const directMeta = directPackages.map((p) => ({
    name: p.name,
    version: p.version,
    role: p.isDirect ? ('runtime' as const) : ('dev' as const),
    license: p.license,
    copyright: extractFirstCopyrightLine(p.files, p.author, p.license),
    repository: p.repository || p.homepage || '',
    bundledFiles: p.files.map((f) => f.filename),
  }));

  const breakdownArr = Object.entries(licenseBreakdown)
    .sort((a, b) => b[1] - a[1])
    .map(([license, count]) => ({ license, count }));

  const tsLines = [
    '// Auto-generated by scripts/collect-licenses.ts from package.json and node_modules',
    '',
    'export interface DirectDependencyLicense {',
    '  name: string;',
    '  version: string;',
    "  role: 'runtime' | 'dev';",
    '  license: string;',
    '  copyright: string;',
    '  repository: string;',
    '  bundledFiles: string[];',
    '}',
    '',
    'export interface LicenseBreakdownItem {',
    '  license: string;',
    '  count: number;',
    '}',
    '',
    `export const LICENSE_INVENTORY_STATS = ${JSON.stringify(
      {
        totalInstalledPackages: collected.length,
        packagesWithNoticeFiles: packagesWithFiles,
        totalBundledNoticeFiles: totalLicenseFiles,
        directDependencyCount: directMeta.length,
        generatedDate: '2026-12-31',
      },
      null,
      2,
    )} as const;`,
    '',
    `export const LICENSE_BREAKDOWN: LicenseBreakdownItem[] = ${JSON.stringify(breakdownArr, null, 2)};`,
    '',
    `export const DIRECT_DEPENDENCY_LICENSES: DirectDependencyLicense[] = ${JSON.stringify(directMeta, null, 2)};`,
    '',
  ];

  fs.writeFileSync(path.join(ROOT_DIR, 'src', 'data', 'licensesMeta.ts'), tsLines.join('\n'), 'utf-8');

  console.log(
    `Generated /public/THIRD-PARTY-LICENSES.txt, /THIRD-PARTY-LICENSES.md, and /src/data/licensesMeta.ts ` +
      `(${collected.length} packages, ${packagesWithFiles} with notice files, ${totalLicenseFiles} verbatim files).`,
  );
}

main();
