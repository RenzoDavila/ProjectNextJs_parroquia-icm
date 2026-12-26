import { cpSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const copies = [
  ["public", ".next/standalone/public"],
  [".next/static", ".next/standalone/.next/static"],
];

for (const [source, destination] of copies) {
  const destinationPath = resolve(destination);
  mkdirSync(destinationPath, { recursive: true });
  cpSync(resolve(source), destinationPath, { recursive: true, force: true });
}
