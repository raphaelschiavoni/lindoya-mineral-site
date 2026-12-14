/**
 * Normaliza as fotos de produto para os cards (tela 4:5, mesma linha de base,
 * altura proporcional ao volume real: 510 ml ≈ 74% do 1 L), com bordas
 * esfumadas para a sombra se dissolver no fundo #fefeff.
 * Uso: node scripts/normalizar-produtos.js   (gera public/images/produtos/*)
 */
const path = require("path");
const sharp = require("sharp");
const dir = path.join(__dirname, "..", "public", "images");
const W = 1000, H = 1250, BASE = Math.round(H * 0.95), BG = { r: 254, g: 254, b: 255 };
const H1L = 0.78, H510 = H1L * 0.74;
const jobs = [
  { src: "pet-510ml-sem-gas.png", out: "pet-510-sem-gas.png", h: H510 },
  { src: "pet-510ml-com-gas.png", out: "pet-510-com-gas.png", h: H510 },
  { src: "pet-1l-sem-gas.png", out: "pet-1l-sem-gas.png", h: H1L },
  { src: "pet-1l-com-gas.png", out: "pet-1l-com-gas.png", h: H1L },
  { src: "pet-premium-lindoya-mineral.png", crop: "left", out: "premium-510-sem-gas.png", h: H510 },
  { src: "pet-premium-lindoya-mineral.png", crop: "right", out: "premium-510-com-gas.png", h: H510 },
];
(async () => {
  for (const j of jobs) {
    let src = await sharp(path.join(dir, j.src)).removeAlpha().toBuffer();
    let meta = await sharp(src).metadata();
    if (j.crop) {
      const half = Math.floor(meta.width / 2);
      src = await sharp(src).extract({ left: j.crop === "left" ? 0 : half, top: 0, width: half, height: meta.height }).toBuffer();
      meta = await sharp(src).metadata();
    }
    const t = await sharp(src).trim({ background: "#fefeff", threshold: 18 }).toBuffer({ resolveWithObject: true });
    const L = -t.info.trimOffsetLeft, T = -t.info.trimOffsetTop, w = t.info.width, h = t.info.height;
    const s = (H * j.h) / h, m = Math.round(h * 0.07);
    const x0 = Math.max(0, L - m), y0 = Math.max(0, T - m);
    const x1 = Math.min(meta.width, L + w + m), y1 = Math.min(meta.height, T + h + m);
    const ew = Math.round((x1 - x0) * s), eh = Math.round((y1 - y0) * s);
    const region = await sharp(src).extract({ left: x0, top: y0, width: x1 - x0, height: y1 - y0 }).resize(ew, eh).toBuffer();
    const f = Math.max(4, Math.round(m * s * 0.6));
    const maskImg = await sharp({ create: { width: ew, height: eh, channels: 3, background: "#000000" } })
      .composite([{ input: { create: { width: Math.max(1, ew - 2 * f), height: Math.max(1, eh - 2 * f), channels: 3, background: "#ffffff" } }, left: f, top: f }])
      .png().toBuffer();
    const mask = await sharp(maskImg).blur(f / 2).extractChannel(0).raw().toBuffer();
    const rgba = await sharp(region).joinChannel(mask, { raw: { width: ew, height: eh, channels: 1 } }).png().toBuffer();
    const left = Math.round((W - w * s) / 2) - Math.round((L - x0) * s);
    const top = BASE - Math.round(h * s) - Math.round((T - y0) * s);
    const cl = Math.max(0, -left), ct = Math.max(0, -top);
    const cw = Math.min(ew - cl, W - Math.max(0, left)), ch = Math.min(eh - ct, H - Math.max(0, top));
    const piece = await sharp(rgba).extract({ left: cl, top: ct, width: cw, height: ch }).toBuffer();
    await sharp({ create: { width: W, height: H, channels: 3, background: BG } })
      .composite([{ input: piece, left: Math.max(0, left), top: Math.max(0, top) }])
      .png({ compressionLevel: 9 }).toFile(path.join(dir, "produtos", j.out));
    console.log(j.out, "ok");
  }
})().catch((e) => { console.error(e); process.exit(1); });
