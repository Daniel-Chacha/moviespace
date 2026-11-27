// Streaming embed providers, tried in order. The player shows one button per
// provider so a viewer can switch when one is down or blocked for them (ad
// blocker, privacy DNS, or an ISP block on that domain).
//
// These hosts retire and rotate domains often. When a player stops loading
// (blank frame, or a "chrome-error://chromewebdata/ ... Unsafe attempt to load
// URL" console error), check that the host still serves a player and update it.
//
// The primary host can be overridden without editing code via
// NEXT_PUBLIC_VIDSRC_HOST in .env.local / Vercel. It must be NEXT_PUBLIC_: the
// TV player runs in the browser, where non-public env vars are undefined.
//
// History:
// - 2026-05: `vidsrc.xyz` went dead.
// - 2026-11: `vidsrc.to` became an ad-script wrapper that nests `vidsrc.sh` in
//   its own iframe without delegating autoplay/encrypted-media, so we embed
//   `vidsrc.sh` directly. `vidsrcme.ru` is now a parked "for sale" domain.

export type StreamSource = {
  label: string;
  url: string;
};

type Provider = {
  label: string;
  movie: (id: number) => string;
  tv: (id: number, season: number, episode: number) => string;
};

const VIDSRC_HOST = process.env.NEXT_PUBLIC_VIDSRC_HOST ?? 'vidsrc.sh';

const PROVIDERS: Provider[] = [
  {
    label: 'Server 1',
    movie: id => `https://${VIDSRC_HOST}/embed/movie/${id}/`,
    tv: (id, s, e) => `https://${VIDSRC_HOST}/embed/tv/${id}/${s}/${e}`,
  },
  {
    label: 'Server 2',
    movie: id => `https://vidlink.pro/movie/${id}`,
    tv: (id, s, e) => `https://vidlink.pro/tv/${id}/${s}/${e}`,
  },
];

export const movieSources = (id: number): StreamSource[] =>
  PROVIDERS.map(p => ({ label: p.label, url: p.movie(id) }));

export const tvSources = (
  id: number,
  season: number,
  episode: number,
): StreamSource[] =>
  PROVIDERS.map(p => ({ label: p.label, url: p.tv(id, season, episode) }));
