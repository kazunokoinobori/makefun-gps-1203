// Where the GPS Finally Gives Up — the device speaks, flat, and quits:
// directions deleted, and the driver is the map now. The program writes
// that one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR); the line
// is a fixed string, so every run produces the same bytes.
import * as fs from "node:fs";
import * as path from "node:path";

const line = "Directions deleted. You are the map now.";

function main(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(dir, { recursive: true });
  const dest = path.join(dir, "entry.txt");
  fs.writeFileSync(dest, line + "\n", "utf8");
  fs.chmodSync(dest, 0o644);
}

main();
