import fs from "node:fs";
const {
  MAKEFUN_INPUT_DIR: input = "/input",
  MAKEFUN_OUTPUT_DIR: output = "/output",
} = process.env;
function swapPairs(line) {
  const chars = [...line];
  for (let i = 0; i + 1 < chars.length; i += 2) {
    [chars[i], chars[i + 1]] = [chars[i + 1], chars[i]];
  }
  return chars.join("");
}
const name = fs.readdirSync(input)[0];
const text = fs.readFileSync(`${input}/${name}`, "utf8");
const answerName = name.replace(/\.in$/, ".out");
fs.mkdirSync(output, { recursive: true });
fs.writeFileSync(`${output}/${answerName}`, text.split("\n").map(swapPairs).join("\n"));
