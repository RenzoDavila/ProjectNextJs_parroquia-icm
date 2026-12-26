import { existsSync } from "node:fs";
import { resolve } from "node:path";

const localEnvPath = resolve(".env.local");

if (existsSync(localEnvPath)) {
  const { default: dotenv } = await import("dotenv");
  const result = dotenv.config({ path: localEnvPath });
  if (result.error) {
    throw result.error;
  }
}

await import("../.next/standalone/server.js");
