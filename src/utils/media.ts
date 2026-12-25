const PEXELS_WIDTHS = [640, 960, 1280, 1600, 2400];

export function withPexelsWidth(url: string, width: number): string {
  try {
    const parsed = new URL(url);
    if (!parsed.hostname.includes('pexels.com')) return url;
    parsed.searchParams.set('w', String(width));
    if (!parsed.searchParams.has('auto')) parsed.searchParams.set('auto', 'compress');
    if (!parsed.searchParams.has('cs')) parsed.searchParams.set('cs', 'tinysrgb');
    return parsed.toString();
  } catch {
    return url;
  }
}

export function buildPexelsSrcSet(url: string, widths: number[] = PEXELS_WIDTHS): string {
  try {
    const parsed = new URL(url);
    if (!parsed.hostname.includes('pexels.com')) return '';
    return widths
      .map((w) => `${withPexelsWidth(url, w)} ${w}w`)
      .join(', ');
  } catch {
    return '';
  }
}
