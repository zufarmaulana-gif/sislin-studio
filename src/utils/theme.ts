import { useEffect, useState } from 'react';

export type ThemeMode = 'dark' | 'light';

export function getDocumentTheme(): ThemeMode {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

/** Reactive hook synced with document.documentElement.dataset.theme for Canvas / SVG / Three.js labs */
export function useThemeMode(): ThemeMode {
  const [theme, setTheme] = useState<ThemeMode>(() => getDocumentTheme());

  useEffect(() => {
    const sync = () => setTheme(getDocumentTheme());
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => obs.disconnect();
  }, []);

  return theme;
}

export interface PlotPalette {
  canvasBgHex: number;
  canvasBgCss: string;
  gridPrimaryHex: number;
  gridSecondaryHex: number;
  gridLine: string;
  axisLine: string;
  textMuted: string;
  textPrimary: string;
  accent: string;
  accentSoft: string;
  positive: string;
  negative: string;
  refLine: string;
}

export function getPlotPalette(theme: ThemeMode): PlotPalette {
  if (theme === 'light') {
    return {
      canvasBgHex: 0xf4f4f6,
      canvasBgCss: '#f4f4f6',
      gridPrimaryHex: 0xc4c4cc,
      gridSecondaryHex: 0xe2e2e7,
      gridLine: 'rgba(24, 24, 27, 0.09)',
      axisLine: 'rgba(24, 24, 27, 0.24)',
      textMuted: '#52525b',
      textPrimary: '#18181b',
      accent: '#b4690e',
      accentSoft: 'rgba(180, 105, 14, 0.28)',
      positive: '#15803d',
      negative: '#dc2626',
      refLine: '#71717a',
    };
  }
  return {
    canvasBgHex: 0x111113,
    canvasBgCss: '#111113',
    gridPrimaryHex: 0x35353a,
    gridSecondaryHex: 0x202024,
    gridLine: 'rgba(237, 237, 237, 0.06)',
    axisLine: 'rgba(237, 237, 237, 0.16)',
    textMuted: '#85858b',
    textPrimary: '#ededed',
    accent: '#e5a94c',
    accentSoft: 'rgba(229, 169, 76, 0.28)',
    positive: '#4cc38a',
    negative: '#e5484d',
    refLine: '#52525b',
  };
}
