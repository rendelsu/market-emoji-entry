import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const outDir = process.argv[2] || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, "🩸", { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644);
