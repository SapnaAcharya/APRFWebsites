import { put } from "@vercel/blob";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = "uploads";
const entries = await readdir(root, { recursive: true, withFileTypes: true });
let count = 0;

for (const entry of entries) {
  if (!entry.isFile()) continue;
  const file = path.join(entry.parentPath, entry.name);
  const key = file.split(path.sep).join("/");
  const blob = await put(key, await readFile(file), {
    access: "public",
    addRandomSuffix: false,
    allowOverwrite: true,
  });
  count++;
  console.log(key, "->", blob.url);
}

console.log("Uploaded", count, "files");