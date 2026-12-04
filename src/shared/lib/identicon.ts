/**
 * GitHub-style identicon data for a name: a 5×5 grid mirrored left to right
 * plus one color, both derived from the name (stable across browsers and
 * builds). Rendered by molecules/supplierAvatar.
 */
/** FNV-1a, 32-bit. Stable across browsers and builds. */
function fnv1a(text: string, seed = 0x811c9dc5): number {
  let h = seed >>> 0;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

export interface Identicon {
  /** cells[row][col], 5×5, mirrored around the middle column. */
  cells: boolean[][];
  color: string;
}

export function identicon(name: string): Identicon {
  const key = name.trim().toLowerCase() || '?';
  const bits = fnv1a(key);
  const hueBits = fnv1a(key, 0x2f7a4c91);

  // 15 bits for the 3 left columns × 5 rows; columns 3–4 mirror 1–0.
  const cells: boolean[][] = [];
  for (let row = 0; row < 5; row++) {
    const left = [0, 1, 2].map((col) => ((bits >>> (row * 3 + col)) & 1) === 1);
    cells.push([left[0], left[1], left[2], left[1], left[0]]);
  }
  // Avoid a nearly blank tile.
  if (cells.flat().filter(Boolean).length < 6) {
    for (const row of cells) for (let c = 0; c < 5; c++) row[c] = !row[c];
  }

  const hue = hueBits % 360;
  const saturation = 45 + ((hueBits >>> 9) % 20); // 45–64%
  const lightness = 48 + ((hueBits >>> 15) % 12); // 48–59%
  return { cells, color: `hsl(${hue}, ${saturation}%, ${lightness}%)` };
}
