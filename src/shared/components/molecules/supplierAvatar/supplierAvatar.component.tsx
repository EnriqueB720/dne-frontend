import * as React from 'react';
import { Box } from '@atoms';
import { solvoColors } from '@constants';
import { identicon } from '@/shared/lib/identicon';

/**
 * A supplier's avatar as a GitHub-style identicon: a 5×5 grid mirrored left
 * to right, cells and color derived from the business name, so each
 * business keeps the same picture everywhere (photos were removed on
 * purpose, see CLAUDE.md). No dependency; plain SVG.
 *
 * Design-system note: the cell color is computed (HSL from the name), not
 * a theme token. That is deliberate: varied hues are what make identicons
 * tell businesses apart. Saturation/lightness are mid-range so it reads on
 * both the light and dark `surfaceMuted` background.
 */

export default function SupplierAvatar({ name, size = 44, radius = '12px' }: { name: string; size?: number; radius?: string }) {
  const { cells, color } = React.useMemo(() => identicon(name), [name]);
  return (
    <Box
      width={`${size}px`}
      height={`${size}px`}
      borderRadius={radius}
      flexShrink={0}
      overflow="hidden"
      bg={solvoColors.surfaceMuted}
      aria-hidden
    >
      {/* 6×6 viewBox = 5 cells + half a cell of margin on each side, like GitHub's. */}
      <svg viewBox="0 0 6 6" width="100%" height="100%" shapeRendering="crispEdges" style={{ display: 'block' }}>
        {cells.flatMap((row, r) =>
          row.map((on, c) => (on ? <rect key={`${r}-${c}`} x={c + 0.5} y={r + 0.5} width={1} height={1} fill={color} /> : null)),
        )}
      </svg>
    </Box>
  );
}
