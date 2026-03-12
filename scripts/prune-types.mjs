import { readdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const PUBLIC_TYPE_FILES = new Set(['index', 'arabicDate', 'arabicTime']);
const DECLARATION_FILE_PATTERN = /\.d\.ts(?:\.map)?$/;

const typesDirectory = fileURLToPath(new URL('../dist/types/', import.meta.url));
const entries = await readdir(typesDirectory, { withFileTypes: true });

await Promise.all(
  entries
    .filter((entry) => entry.isFile() && DECLARATION_FILE_PATTERN.test(entry.name))
    .filter((entry) => !PUBLIC_TYPE_FILES.has(entry.name.replace(/\.d\.ts(?:\.map)?$/, '')))
    .map((entry) => rm(new URL(`../dist/types/${entry.name}`, import.meta.url)))
);
