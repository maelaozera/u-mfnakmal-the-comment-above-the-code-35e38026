import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One clause per part, in reading order. Each part carries a label so a
// reviewer can see which clause does what: the admission, the shrug,
// then the punchline that lands on the last few words.
interface CommentPart {
  label: string;
  text: string;
}

const PARTS: CommentPart[] = [
  { label: "admission", text: "// Yes, it sleeps for 3 seconds." },
  { label: "shrug", text: "No, nobody knows why." },
  { label: "punchline", text: "Removing it takes down checkout." },
];

const MAX_CHARS = 200;

function joinParts(parts: CommentPart[]): string {
  const texts = parts.map((part) => {
    const text = part.text.trim();
    if (text.length === 0) {
      throw new Error(`comment part "${part.label}" is empty`);
    }
    if (/\s/.test(text) && text.includes("\n")) {
      throw new Error(`comment part "${part.label}" must not contain a newline`);
    }
    return text;
  });
  return texts.join(" ");
}

function buildEntry(parts: CommentPart[]): string {
  return joinParts(parts);
}

function validateLine(line: string): void {
  const chars = [...line].length;
  if (chars === 0 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
}

function main(): void {
  const line = buildEntry(PARTS);
  validateLine(line);
  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, line, "utf8");
  console.log(`wrote ${[...line].length} chars to ${outPath}`);
}

main();
