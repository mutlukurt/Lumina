import sharp from "sharp";
import { readFile, writeFile, readdir } from "node:fs/promises";
import path from "node:path";

const PUBLIC_DIR = path.resolve("public");

// Map of source PNG -> output WebP + the max display width we ever render it at.
// Hero/service are large full-bleed; case studies render at ~700px on desktop.
const TARGETS = [
  { src: "hero-bg.png", out: "hero-bg.webp", width: 1920, quality: 72 },
  { src: "service-bg.png", out: "service-bg.webp", width: 1100, quality: 74 },
  { src: "case-eclipse.png", out: "case-eclipse.webp", width: 1200, quality: 74 },
  { src: "case-apex.png", out: "case-apex.webp", width: 900, quality: 74 },
  { src: "case-kronos.png", out: "case-kronos.webp", width: 900, quality: 74 },
  { src: "case-aether.png", out: "case-aether.webp", width: 1200, quality: 74 },
];

async function makeBlur(buffer) {
  const tiny = await sharp(buffer)
    .resize(16, 16, { fit: "cover" })
    .webp({ quality: 30 })
    .toBuffer();
  return `data:image/webp;base64,${tiny.toString("base64")}`;
}

async function run() {
  const blurMap = {};
  for (const t of TARGETS) {
    const srcPath = path.join(PUBLIC_DIR, t.src);
    const outPath = path.join(PUBLIC_DIR, t.out);
    const input = await readFile(srcPath);

    const pipeline = sharp(input)
      .resize({ width: t.width, withoutEnlargement: true })
      .webp({ quality: t.quality, effort: 6 });

    const outBuf = await pipeline.toBuffer();
    await writeFile(outPath, outBuf);

    blurMap[t.out] = await makeBlur(input);

    console.log(
      `${t.src} -> ${t.out}: ${(outBuf.length / 1024).toFixed(0)} KB`
    );
  }

  await writeFile(
    path.join("app", "blur-data.json"),
    JSON.stringify(blurMap, null, 2)
  );
  console.log("Wrote app/blur-data.json");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
