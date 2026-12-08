import { createElement } from 'react';
import { icons } from 'lucide-react';

// Project icon set (house style: 24px grid, 1.75 stroke, one filled `.hit` the theme paints orange).
// Inner SVG markup is static and authored here, never user input.
const custom: Record<string, string> = {
  ApiNotes: "<path d=\"M8.5 3.5h-1a2 2 0 0 0-2 2v4a2.5 2.5 0 0 1-2.5 2.5 2.5 2.5 0 0 1 2.5 2.5v4a2 2 0 0 0 2 2h1m7-17h1a2 2 0 0 1 2 2v4A2.5 2.5 0 0 0 21 12a2.5 2.5 0 0 0-2.5 2.5v4a2 2 0 0 1-2 2h-1\"/> <circle class=\"hit\" cx=\"12\" cy=\"12\" r=\"2.1\" fill=\"currentColor\" stroke=\"none\"/>",
  Architecture: "<circle cx=\"5\" cy=\"5\" r=\"1.6\"/> <circle cx=\"19\" cy=\"5\" r=\"1.6\"/> <circle cx=\"5\" cy=\"19\" r=\"1.6\"/> <circle cx=\"19\" cy=\"19\" r=\"1.6\"/> <path d=\"m6.1 6.1 3.3 3.3m8.5-3.3-3.3 3.3m-8.5 8.5 3.3-3.3m8.5 3.3-3.3-3.3\"/> <circle class=\"hit\" cx=\"12\" cy=\"12\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/>",
  Benchmark: "<path d=\"M3 7V3h4m10 0h4v4m0 10v4h-4m-10 0H3v-4\"/> <path d=\"M8.4 8.5h.2m6.8 0h.2m-7.2 7h.2\"/> <circle class=\"hit\" cx=\"15.5\" cy=\"15.5\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/>",
  Cleanup: "<path d=\"m4.3 14.6 9.1-10.1a1 1 0 0 1 1.4-.1l5.8 5a1 1 0 0 1 .1 1.4l-9 10.2H9l-4.6-4a1.7 1.7 0 0 1-.1-2.4Zm3.7-4.1 7.15 6.6M11.7 21h3.8\"/> <circle class=\"hit\" cx=\"20\" cy=\"20\" r=\"1.85\" fill=\"currentColor\" stroke=\"none\"/>",
  ColdStart: "<path d=\"M7.8 5.5a8.25 8.25 0 1 0 8.4 0M12 3v3m0 2.5v9.3m-3.8-6.6 7.6 4.4m0-4.4-7.6 4.4\"/> <circle class=\"hit\" cx=\"12\" cy=\"8.5\" r=\"1.7\" fill=\"currentColor\" stroke=\"none\"/>",
  Cost: "<circle cx=\"7.5\" cy=\"7.5\" r=\"4.5\"/> <path d=\"M7.5 5.5v4M3 20.5h18M15 20.5v-5M19.5 20.5V9\"/> <circle class=\"hit\" cx=\"10.5\" cy=\"18\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/>",
  DataAttribution: "<ellipse cx=\"9.5\" cy=\"6.5\" rx=\"6.5\" ry=\"3\"/> <path d=\"M16 6.5V12M3 6.5V17c0 1.7 2.9 3 6.5 3 1.7 0 3.3-.3 4.5-.8M3 11.8c0 1.7 2.9 3 6.5 3 .9 0 1.75-.08 2.5-.23\"/> <path d=\"M13 12h4l4 4-5 5-4-4v-4Z\"/> <circle class=\"hit\" cx=\"15.7\" cy=\"15.5\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/>",
  Filters: "<path d=\"M6.9 4h.2m4.8 0h.2m4.8 0h.2m-13.6 4h17L14 14v1.5L10 17v-3Z\"/> <circle class=\"hit\" cx=\"12\" cy=\"20.2\" r=\"1.8\" fill=\"currentColor\" stroke=\"none\"/>",
  FreeTier: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/> <path d=\"M6 10h12m-8 0V8m4 2V8m4 2V8m-6 8-6-6\"/> <circle class=\"hit\" cx=\"6\" cy=\"10\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/>",
  Infrastructure: "<rect x=\"3\" y=\"3.5\" width=\"18\" height=\"7\" rx=\"1.25\"/> <rect x=\"3\" y=\"13.5\" width=\"18\" height=\"7\" rx=\"1.25\"/> <path d=\"M6.9 7h.2m5.4 0h5m-5 10h5\"/> <circle class=\"hit\" cx=\"7\" cy=\"17\" r=\"1.8\" fill=\"currentColor\" stroke=\"none\"/>",
  LatencyRecall: "<circle cx=\"12\" cy=\"13\" r=\"7.6\"/> <path d=\"M10 3h4m-2 0v2.4m0 3v1M7.5 13h1m3.5 3.8v.9m0-4.7 3.5-2.5\"/> <circle class=\"hit\" cx=\"15.5\" cy=\"10.5\" r=\"1.65\" fill=\"currentColor\" stroke=\"none\"/>",
  LoadAndMeasure: "<path d=\"M3 18v-2a9 9 0 0 1 18 0v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Zm3.5-3.5 1 .4m4.5-4.4v1m5.5 3-.9.4\"/> <path class=\"hit\" d=\"m11.1 15.6 4.5-3.2-2.3 4.8a1.35 1.35 0 1 1-2.2-1.6Z\" fill=\"currentColor\" stroke=\"none\"/>",
  Reference: "<path d=\"M12 7C9.5 5 6 5 3 5v13c3 0 6.5 0 9 2 2.5-2 6-2 9-2V5c-3 0-6.5 0-9 2Zm0 0v13\"/> <path class=\"hit\" d=\"m14.5 5.75 4-.75v8l-2-1.5-2 1.5Z\" fill=\"currentColor\" stroke=\"none\"/>",
  Reproduce: "<path d=\"M8 3h8m-6 0v6l-5.7 8.8A2 2 0 0 0 6 21h12a2 2 0 0 0 1.7-3.2L14 9V3m-7.6 11.5h7.7m.4 3.5h2.7\"/> <circle class=\"hit\" cx=\"14.1\" cy=\"14.5\" r=\"1.65\" fill=\"currentColor\" stroke=\"none\"/>",
  Requirements: "<path d=\"M8.5 5H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-3.5\"/> <rect x=\"8.5\" y=\"3\" width=\"7\" height=\"4\" rx=\"1\"/> <path d=\"m7.5 11.5 1.5 1.5 2.5-2.5m2.5 1.5h2.5m-9 5h1m3 0h5\"/> <circle class=\"hit\" cx=\"11.5\" cy=\"10.5\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/>",
  Results: "<path d=\"M3 3v18h18m-13 0v-1.5M3 15h1.5\"/> <path d=\"M11.4 9h.2m1.3 5h.2m3.8-2h.2m2.3 4.5h.2\"/> <circle class=\"hit\" cx=\"7.5\" cy=\"5.5\" r=\"2.1\" fill=\"currentColor\" stroke=\"none\"/>",
  Talk: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1\"/> <path d=\"M12 16v5m-3 0h6M6.5 10.5h4m-4 2.5H13\"/> <circle class=\"hit\" cx=\"16\" cy=\"8.5\" r=\"1.7\" fill=\"currentColor\" stroke=\"none\"/>",
};

/** Resolve a frontmatter/meta icon name: project icon first, Lucide as fallback. */
export function resolveIcon(name?: string) {
  if (!name) return undefined;
  const inner = custom[name];
  if (inner)
    return createElement('svg', {
      xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
      strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round', className: 'fv-glyph',
      'aria-hidden': true, dangerouslySetInnerHTML: { __html: inner },
    });
  const Lucide = icons[name as keyof typeof icons];
  if (!Lucide) console.warn(`[icons] Unknown icon: ${name}`);
  return Lucide ? createElement(Lucide) : undefined;
}
