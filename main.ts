import { mkdirSync, writeFileSync } from "node:fs";
const line = "I didn't lock myself inside, I staged a tiny protest until you finally buy me a spare and stop leaving me in the fridge next to the milk.";
mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", line + "\n", "utf8");
console.log(line);
