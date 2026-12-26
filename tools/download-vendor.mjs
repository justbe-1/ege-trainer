/* ============================================================
   Скачивает KaTeX и function-plot (npm-тарболлы) в vendor/.
   Запуск: node tools/download-vendor.mjs
   Нужен интернет; тарболлы затем распаковываются (tar).
   ============================================================ */

import https from "node:https";
import fs from "node:fs";
import path from "node:path";

const FILES = [
  {
    url: "https://registry.npmjs.org/katex/-/katex-0.19.1.tgz",
    dest: "vendor/katex.tgz",
  },
  {
    url: "https://registry.npmjs.org/function-plot/-/function-plot-1.26.1.tgz",
    dest: "vendor/function-plot.tgz",
  },
];

function download(url, dest, redirects = 0) {
  return new Promise((resolve, reject) => {
    if (redirects > 5) {
      reject(new Error("too many redirects: " + url));
      return;
    }
    https
      .get(url, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          res.resume();
          const next = new URL(res.headers.location, url).toString();
          download(next, dest, redirects + 1).then(resolve, reject);
          return;
        }
        if (res.statusCode !== 200) {
          res.resume();
          reject(new Error("HTTP " + res.statusCode + " for " + url));
          return;
        }
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        const out = fs.createWriteStream(dest);
        res.pipe(out);
        out.on("finish", () => out.close(() => resolve()));
        out.on("error", reject);
      })
      .on("error", reject);
  });
}

for (const file of FILES) {
  process.stdout.write("downloading " + file.url + "\n");
  await download(file.url, file.dest);
  const size = fs.statSync(file.dest).size;
  const magic = fs.readFileSync(file.dest).subarray(0, 2);
  const ok = magic[0] === 0x1f && magic[1] === 0x8b;
  process.stdout.write(`  saved ${file.dest} (${size} bytes, gzip=${ok})\n`);
}

process.stdout.write("DONE\n");
