export const LANDING_LANGS = ['uz', 'ru', 'en', 'pl', 'uk'] as const;
export type LandingLang = (typeof LANDING_LANGS)[number];
export const DEFAULT_LANDING_LANG: LandingLang = 'uz';

/**
 * Picks the landing language from an Accept-Language header.
 * Highest q wins; ties keep header order; unknown or missing header -> uz (x-default).
 */
export function pickLandingLang(header: string | undefined | null): LandingLang {
  if (!header) return DEFAULT_LANDING_LANG;
  const ranked = header
    .split(',')
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(';');
      const q = params
        .map((p) => p.trim())
        .find((p) => p.startsWith('q='));
      const quality = q ? Number(q.slice(2)) : 1;
      return {
        base: tag.trim().toLowerCase().split('-')[0],
        quality: Number.isFinite(quality) ? quality : 0,
        index,
      };
    })
    .filter((x) => x.base && x.quality > 0)
    .sort((a, b) => b.quality - a.quality || a.index - b.index);
  for (const { base } of ranked) {
    if ((LANDING_LANGS as readonly string[]).includes(base)) return base as LandingLang;
  }
  return DEFAULT_LANDING_LANG;
}
