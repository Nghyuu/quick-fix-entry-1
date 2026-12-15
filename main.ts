import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const statusLine =
  "✅ Quick fix shipped! Promised 5 minutes, delivered in 3 days: full rewrite, two database migrations, and that typo is gone. Tiny note: everyone needs a new account. You're welcome!";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, statusLine + "\n", "utf8");

try {
  chmodSync(outPath, 0o644);
} catch {
  // Permissions are best-effort; the file content is what matters.
}
