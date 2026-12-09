import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Reads the pixel size of a WebP file in public/ at build time, so a media
 * frame can reserve its space before any image loads.
 */
export function webpSize(publicPath: string): { width: number; height: number } {
  const buf = readFileSync(join(process.cwd(), 'public', publicPath));
  const kind = buf.toString('ascii', 12, 16);
  if (kind === 'VP8X') {
    return { width: buf.readUIntLE(24, 3) + 1, height: buf.readUIntLE(27, 3) + 1 };
  }
  if (kind === 'VP8 ') {
    return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
  }
  if (kind === 'VP8L') {
    const bits = buf.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  throw new Error(`Not a WebP file: ${publicPath}`);
}

/** CSS aspect-ratio value ("1200 / 727") for a WebP in public/. */
export function webpRatio(publicPath: string): string {
  const { width, height } = webpSize(publicPath);
  return `${width} / ${height}`;
}
