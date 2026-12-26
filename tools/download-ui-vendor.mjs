/* ============================================================
   Скачивает UI-библиотеки в vendor/ (нужен интернет):
     - @fontsource-variable/inter      → vendor/fonts/inter/
     - @fontsource-variable/jetbrains-mono → vendor/fonts/jetbrains-mono/
     - lucide                          → vendor/lucide/
   Запуск: node tools/download-ui-vendor.mjs
   Скрипт обращается к npm-реестру, скачивает тарболлы во временную
   папку, распаковывает (системный tar) и копирует нужные файлы.
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";

const PACKAGES = [
  {
    name: "@fontsource-variable/inter",
    key: "inter",
    target: "vendor/fonts/inter",
    css: { from: "package/wght.css", to: "inter.css" },
    files: { from: "package/files", to: "files", filter: /-wght-normal\.woff2$/ },
    license: { from: "package/LICENSE", to: "LICENSE.txt" },
  },
  {
    name: "@fontsource-variable/jetbrains-mono",
    key: "jetbrains-mono",
    target: "vendor/fonts/jetbrains-mono",
    css: { from: "package/wght.css", to: "jetbrains-mono.css" },
    files: { from: "package/files", to: "files", filter: /-wght-normal\.woff2$/ },
    license: { from: "package/LICENSE", to: "LICENSE.txt" },
  },
  {
    name: "lucide",
    key: "lucide",
    target: "vendor/lucide",
    files: [
      { from: "package/dist/umd/lucide.min.js", to: "lucide.min.js" },
    ],
    license: { from: "package/LICENSE", to: "LICENSE.txt" },
  },
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    if (typeof fetch !== "function") {
      reject(new Error("Нужен Node.js 18+ (глобальный fetch)."));
      return;
    }
    fetch(url)
      .then(async (res) => {
        if (!res.ok) throw new Error("HTTP " + res.status + " для " + url);
        const buf = Buffer.from(await res.arrayBuffer());
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest, buf);
        resolve();
      })
      .catch(reject);
  });
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "ege-ui-vendor-"));
console.log("Временная папка:", tmp);

for (const pkg of PACKAGES) {
  const metaUrl = "https://registry.npmjs.org/" + pkg.name + "/latest";
  console.log("Метаданные:", metaUrl);
  const res = await fetch(metaUrl);
  if (!res.ok) throw new Error("Не удалось получить метаданные: HTTP " + res.status);
  const meta = await res.json();
  console.log("  версия:", meta.version);

  const tgz = path.join(tmp, pkg.key + ".tgz");
  await download(meta.dist.tarball, tgz);
  const out = path.join(tmp, pkg.key);
  fs.mkdirSync(out, { recursive: true });
  execFileSync("tar", ["-xzf", tgz, "-C", out], { stdio: "inherit" });

  const dest = path.join(process.cwd(), pkg.target);
  fs.rmSync(dest, { recursive: true, force: true });
  fs.mkdirSync(dest, { recursive: true });

  if (pkg.css) {
    const src = path.join(out, pkg.css.from);
    const to = path.join(dest, pkg.css.to);
    fs.copyFileSync(src, to);
    console.log("  css:", pkg.css.to);
  }

  if (Array.isArray(pkg.files)) {
    for (const item of pkg.files) {
      const src = path.join(out, item.from);
      const to = path.join(dest, item.to);
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(src, to);
      console.log("  file:", item.to);
    }
  } else if (pkg.files) {
    const srcDir = path.join(out, pkg.files.from);
    const toDir = path.join(dest, pkg.files.to);
    fs.mkdirSync(toDir, { recursive: true });
    let copied = 0;
    for (const name of fs.readdirSync(srcDir)) {
      if (pkg.files.filter && !pkg.files.filter.test(name)) continue;
      fs.copyFileSync(path.join(srcDir, name), path.join(toDir, name));
      copied += 1;
    }
    console.log("  files:", copied, "→", pkg.files.to);
  }

  if (pkg.license) {
    const src = path.join(out, pkg.license.from);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(dest, pkg.license.to));
      console.log("  license:", pkg.license.to);
    }
  }
}

fs.rmSync(tmp, { recursive: true, force: true });
console.log("DONE");
