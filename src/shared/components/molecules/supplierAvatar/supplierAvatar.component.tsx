import * as React from 'react';
import { Flex } from '@atoms';
import { solvoColors, solvoFonts, solvoGradients } from '@constants';

/**
 * A supplier's avatar: the business initials on a color picked from the
 * name, so each business keeps the same look everywhere (photos were
 * removed on purpose — see CLAUDE.md). Theme tokens only, so it works in
 * dark mode; emerald/amber/rose stay reserved for status.
 */
const PALETTE: Array<{ bg: string; fg: string }> = [
  { bg: solvoColors.brandSoft, fg: solvoColors.brandText },
  { bg: solvoColors.accentSoft, fg: solvoColors.accentText },
  { bg: solvoGradients.brand, fg: solvoColors.brandFg },
  { bg: solvoColors.surfaceMuted, fg: solvoColors.text },
];

/** "Catering Gourmet CR" → "CG"; "DJ Mauricio" → "DM"; "Solvo" → "SO". */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function paletteFor(name: string) {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return PALETTE[hash % PALETTE.length];
}

export default function SupplierAvatar({ name, size = 44, radius = '12px' }: { name: string; size?: number; radius?: string }) {
  const { bg, fg } = paletteFor(name);
  return (
    <Flex
      width={`${size}px`}
      height={`${size}px`}
      borderRadius={radius}
      align="center"
      justify="center"
      flexShrink={0}
      color={fg}
      fontFamily={solvoFonts.display}
      fontWeight={800}
      fontSize={`${Math.round(size * 0.38)}px`}
      letterSpacing="-0.02em"
      style={{ background: bg }}
      aria-hidden
    >
      {initials(name)}
    </Flex>
  );
}
