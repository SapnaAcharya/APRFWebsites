import { readdir, readFile } from "node:fs/promises";
import { put } from "@vercel/blob";

const files = (await readdir("uploads")).filter((f) => /^[a-f0-9]{32}\.(webp|pdf|svg)$/.test(f));
console.log(`Found ${files.length} files`);
let done = 0;
for (const file of files) {
  await put(`media/${file}`, await readFile(`uploads/${file}`), {
    access: "public", addRandomSuffix: false, allowOverwrite: true,
  });
  console.log(`${++done}/${files.length} ${file}`);
}
