// THE WORLD IN ONE DAY — Saturday 28 November 2026.
// Entry program for make.fun competition news-image-20261128.
//
// The entry image (entry.png, 1024x1024, 32 stories, 5 continents) was drawn
// in advance from verified reporting of Saturday 28 November 2026 and ships
// beside this file. This program's only job is to deliver those exact bytes
// to the grader's output directory, deterministically, with no network and
// no input other than the shipped image itself.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The grader runs it with /output as the destination and runs it twice;
// both runs must write byte-identical output, which a pure copy guarantees.

import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The shipped picture and the gate limits from the competition rules.
const ENTRY_FILE = 'entry.png';
const MAX_BYTES = 1_048_576; // 1 MiB
const MAX_SIDE = 1024; // pixels
const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

// Integrity fingerprint of the verified entry image (1024x1024, 310,451 bytes).
// The copy is refused, loudly, if the shipped file ever stops matching it,
// so a damaged or swapped image can never be submitted silently.
const EXPECTED_SHA256 =
  'dd685c2652cdb58c795708f4c69c0a15e3e774dea8d5fe1dd76b840da9e31b20';
const EXPECTED_BYTES = 310_451;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

/** SHA-256 of a buffer, as lowercase hex. */
function sha256Hex(data: Buffer): string {
  return createHash('sha256').update(data).digest('hex');
}

/** Width and height read from a PNG's IHDR chunk, or null when not a PNG. */
function pngSize(data: Buffer): { width: number; height: number } | null {
  if (data.length < 24) return null;
  for (let i = 0; i < PNG_MAGIC.length; i += 1) {
    if (data[i] !== PNG_MAGIC[i]) return null;
  }
  if (data.toString('ascii', 12, 16) !== 'IHDR') return null;
  return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
}

/**
 * Every gate limit the shipped picture is past, one line each.
 * An empty list means the picture is inside every limit the program can see;
 * the sealed gate still re-checks the whole file, chunk by chunk.
 */
function pictureProblems(data: Buffer): string[] {
  const problems: string[] = [];
  const size = pngSize(data);
  if (size === null) {
    problems.push(`${ENTRY_FILE} is not a PNG image`);
    return problems;
  }
  if (data.length > MAX_BYTES) {
    problems.push(
      `${ENTRY_FILE} is ${data.length.toLocaleString('en-US')} bytes (max ${MAX_BYTES.toLocaleString('en-US')})`,
    );
  }
  if (size.width > MAX_SIDE || size.height > MAX_SIDE) {
    problems.push(
      `${ENTRY_FILE} is ${size.width}x${size.height} pixels (max ${MAX_SIDE}x${MAX_SIDE})`,
    );
  }
  if (size.width < 1 || size.height < 1) {
    problems.push(`${ENTRY_FILE} is ${size.width}x${size.height} pixels (min 1x1)`);
  }
  return problems;
}

/** Where the grader wants the output: /output, or MAKEFUN_OUTPUT_DIR locally. */
function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(here, ENTRY_FILE);
  if (!existsSync(sourcePath)) {
    throw new Error(`missing shipped image: ${sourcePath}`);
  }

  const image = readFileSync(sourcePath);
  const problems = pictureProblems(image);
  if (problems.length > 0) {
    for (const line of problems) console.error(`main.ts: ${line}`);
    throw new Error('entry image is outside the gate limits; refusing to copy it');
  }

  // Integrity guard: the bytes copied must be the verified picture, exactly —
  // same fingerprint, same size, same pixel dimensions.
  const digest = sha256Hex(image);
  const dims = pngSize(image)!;
  if (
    digest !== EXPECTED_SHA256 ||
    image.length !== EXPECTED_BYTES ||
    dims.width !== EXPECTED_WIDTH ||
    dims.height !== EXPECTED_HEIGHT
  ) {
    throw new Error(
      `entry image integrity mismatch: got sha256 ${digest} (${image.length} bytes, ` +
        `${dims.width}x${dims.height}), expected sha256 ${EXPECTED_SHA256} ` +
        `(${EXPECTED_BYTES} bytes, ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT})`,
    );
  }

  // Create the destination if needed. Never delete anything inside it:
  // /output may be a bind mount, and only its entries are ours to replace.
  const destDir = outputDir();
  mkdirSync(destDir, { recursive: true });
  const destPath = join(destDir, ENTRY_FILE);
  writeFileSync(destPath, image);

  // Read the copy back and prove it is byte-identical to the shipped image.
  const copied = readFileSync(destPath);
  if (!copied.equals(image) || sha256Hex(copied) !== EXPECTED_SHA256) {
    throw new Error(`verification failed: ${destPath} differs from ${sourcePath}`);
  }
  const size = pngSize(copied)!;
  const stat = statSync(destPath);
  console.log(
    `main.ts: wrote ${destPath} (${stat.size.toLocaleString('en-US')} bytes, ` +
      `${size.width}x${size.height}, sha256 ${digest.slice(0, 16)}...)`,
  );
}

try {
  main();
} catch (error) {
  console.error(`main.ts: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}
