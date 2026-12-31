// First to pass v1.1: CSV column count (Node 22, no dependencies).
// Per line: fields = outside-quote commas + 1; "" inside quotes is a literal quote.
// Reads /input files to /output, a file argument to stdout, or stdin to stdout.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
function count(line: string): number {
  let n = 1, q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      if (q && line[i + 1] === '"') i++;
      else q = !q;
    } else if (c === "," && !q) n++;
  }
  return n;
}
function run(s: string): string {
  if (s === "") return "";
  const lines = s.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  return lines.map((l) => count(l.replace(/\r$/, ""))).join("\n") + "\n";
}
if (existsSync("/input")) {
  mkdirSync("/output", { recursive: true });
  for (const f of readdirSync("/input"))
    writeFileSync("/output/" + f.replace(/\.in$/, ".out"), run(readFileSync("/input/" + f, "utf8")));
} else if (process.argv[2]) {
  process.stdout.write(run(readFileSync(process.argv[2], "utf8")));
} else {
  let s = "";
  process.stdin.on("data", (d) => (s += d)).on("end", () => process.stdout.write(run(s)));
}
