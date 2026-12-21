interface DemoQrProps {
  value: string;
  size?: number;
  label: string;
}

const MODULES = 21;
const FINDERS: [number, number][] = [
  [0, 0],
  [MODULES - 7, 0],
  [0, MODULES - 7],
];

function finderCell(x: number, y: number): boolean | null {
  for (const [ox, oy] of FINDERS) {
    const dx = x - ox;
    const dy = y - oy;
    if (dx >= 0 && dx < 7 && dy >= 0 && dy < 7) {
      const border = dx === 0 || dx === 6 || dy === 0 || dy === 6;
      const center = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
      return border || center;
    }
  }
  return null;
}

function isSeparator(x: number, y: number): boolean {
  for (const [ox, oy] of FINDERS) {
    const dx = x - ox;
    const dy = y - oy;
    if (dx >= -1 && dx <= 7 && dy >= -1 && dy <= 7) {
      const insideFinder = dx >= 0 && dx < 7 && dy >= 0 && dy < 7;
      if (!insideFinder) return true;
    }
  }
  return false;
}

function hashValue(value: string): number {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash) || 1;
}

/** Decorative pseudo-QR pattern for demo screens. It is not a real or scannable code. */
export function DemoQr({ value, size = 168, label }: DemoQrProps) {
  const seed = hashValue(value);
  const cells: JSX.Element[] = [];
  for (let y = 0; y < MODULES; y += 1) {
    for (let x = 0; x < MODULES; x += 1) {
      const finder = finderCell(x, y);
      let filled = false;
      if (finder !== null) {
        filled = finder;
      } else if (!isSeparator(x, y)) {
        const mixed = (seed ^ Math.imul(x + 7, 73856093) ^ Math.imul(y + 11, 19349663)) >>> 0;
        filled = ((mixed >> 3) + x + y * 2) % 7 < 4;
      }
      if (filled) {
        cells.push(<rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} />);
      }
    }
  }
  return (
    <svg
      className="demo-qr"
      width={size}
      height={size}
      viewBox={`0 0 ${MODULES} ${MODULES}`}
      role="img"
      aria-label={label}
    >
      <rect width={MODULES} height={MODULES} fill="#ffffff" />
      <g fill="#143a2c">{cells}</g>
    </svg>
  );
}
