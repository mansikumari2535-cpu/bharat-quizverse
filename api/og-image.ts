import { generateOgImageSvg } from '../src/utils/ogImage.ts';

interface ServerlessReq {
  query?: Record<string, string | string[] | undefined>;
}

interface ServerlessRes {
  status: (code: number) => ServerlessRes;
  send: (body: string) => void;
  setHeader: (name: string, value: string) => void;
}

export default function handler(req: ServerlessReq, res: ServerlessRes) {
  const q = req.query ?? {};
  const str = (val: string | string[] | undefined): string | undefined =>
    typeof val === 'string' ? val : Array.isArray(val) ? val[0] : undefined;

  const themeRaw = str(q.theme);
  const theme =
    themeRaw === 'peacock' || themeRaw === 'royal' || themeRaw === 'saffron' || themeRaw === 'festive'
      ? themeRaw
      : 'saffron';

  const svg = generateOgImageSvg({
    mode: str(q.mode),
    score: str(q.score),
    total: str(q.total),
    band: str(q.band),
    streak: str(q.streak),
    challenger: str(q.challenger),
    lang: str(q.lang) === 'hi' ? 'hi' : 'en',
    theme,
    title: str(q.title),
  });

  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=86400');
  res.status(200).send(svg);
}
