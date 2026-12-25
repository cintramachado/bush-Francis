import { copyFile, mkdir, rm } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = resolve(root, "www");
const assets = ["index.html", "styles.css", "app.js", "scale-data.js"];

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await Promise.all(assets.map(asset => copyFile(resolve(root, asset), resolve(output, asset))));

console.log(`Arquivos web preparados em ${output}`);
