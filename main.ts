import { readdirSync, readFileSync, writeFileSync } from "node:fs";

function quote(s: string): string {
  return s.includes(",") || s.includes('"') || s.includes("\n") || s.includes("\r")
    ? '"' + s.replaceAll('"', '""') + '"'
    : s;
}

function convert(text: string): string {
  const rows = JSON.parse(text);
  const flat: [string, string][][] = new Array(rows.length);
  const colSet = new Set<string>();
  for (let i = 0; i < rows.length; i++) {
    const out: [string, string][] = [];
    const stack: [string, any][] = [["", rows[i]]];
    while (stack.length) {
      const [prefix, val] = stack.pop()!;
      if (val !== null && typeof val === "object" && !Array.isArray(val)) {
        const keys = Object.keys(val);
        for (let k = keys.length - 1; k >= 0; k--) {
          const key = keys[k];
          stack.push([prefix ? prefix + "." + key : key, val[key]]);
        }
      } else if (prefix) {
        const s =
          val === null || val === undefined
            ? ""
            : typeof val === "string"
              ? val
              : Array.isArray(val)
                ? JSON.stringify(val)
                : String(val);
        out.push([prefix, quote(s)]);
        colSet.add(prefix);
      }
    }
    flat[i] = out;
  }
  const cols = [...colSet].sort();
  const index = new Map<string, number>();
  for (let i = 0; i < cols.length; i++) index.set(cols[i], i);
  const lines: string[] = new Array(rows.length + 1);
  lines[0] = cols.map(quote).join(",");
  for (let i = 0; i < rows.length; i++) {
    const cells: string[] = new Array(cols.length).fill("");
    for (const [k, v] of flat[i]) cells[index.get(k)!] = v;
    lines[i + 1] = cells.join(",");
  }
  return lines.join("\n") + "\n";
}

let inputs: string[] = [];
try {
  inputs = readdirSync("/input").filter((f) => f.endsWith(".in"));
} catch {}
if (inputs.length) {
  for (const f of inputs) {
    const id = f.slice(0, -3);
    writeFileSync("/output/" + id + ".out", convert(readFileSync("/input/" + f, "utf8")));
  }
} else {
  process.stdout.write(convert(readFileSync(0, "utf8")));
}
