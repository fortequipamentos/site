import sharp from "sharp";
import { mkdir, copyFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const BASE = "D:/HD/TRABALHOS/FORT/MKT/Criação";
const EQUIP_SRC = path.join(BASE, "Google meu negocio", "Equipamentos");
const LOGO_SRC = path.join(BASE, "LOGO", "PNG");

const EQUIP_OUT = "public/equipamentos";
const LOGO_OUT = "public/logos";

// source filename -> output slug
const equipment = {
  "Abrigos.png": "abrigos",
  "Andaimes.png": "andaimes",
  "Betoneiras.png": "betoneiras",
  "Compactadores.png": "compactadores",
  "Geradores de energia.png": "geradores",
  "Marteletes de alto impacto.png": "marteletes-grandes",
  "Marteletes pequenos.png": "marteletes-pequenos",
  "Placa vibratória.png": "placa-vibratoria",
  "Vibrador de concreto.png": "vibrador-concreto",
};

// Cópias diretas (mantêm a cor original)
const logos = {
  "Logo Azul.png": "logo-azul.png",
  "Ativo 52.png": "logo-preta.png",
};

// Logo branco gerado invertendo o logo preto (negate só nos canais de cor,
// preservando a transparência). O arquivo "Logo branca - Horizontal.png" do
// material original é, na verdade, preto — invisível em fundo escuro.
const BLACK_LOGO = path.join(LOGO_SRC, "Ativo 52.png");

async function run() {
  await mkdir(EQUIP_OUT, { recursive: true });
  await mkdir(LOGO_OUT, { recursive: true });

  for (const [file, slug] of Object.entries(equipment)) {
    const src = path.join(EQUIP_SRC, file);
    if (!existsSync(src)) {
      console.warn("MISSING equip:", src);
      continue;
    }
    const out = path.join(EQUIP_OUT, `${slug}.webp`);
    await sharp(src)
      .resize({ width: 900, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(out);
    console.log("equip ->", out);
  }

  for (const [file, dest] of Object.entries(logos)) {
    const src = path.join(LOGO_SRC, file);
    if (!existsSync(src)) {
      console.warn("MISSING logo:", src);
      continue;
    }
    await copyFile(src, path.join(LOGO_OUT, dest));
    console.log("logo ->", dest);
  }

  // Logo branco de verdade (negate dos canais de cor, mantém alpha)
  let whiteLogoBuf = null;
  if (existsSync(BLACK_LOGO)) {
    whiteLogoBuf = await sharp(BLACK_LOGO)
      .negate({ alpha: false })
      .toBuffer();
    await sharp(whiteLogoBuf).toFile(path.join(LOGO_OUT, "logo-branca.png"));
    console.log("logo -> logo-branca.png (branco gerado)");
  }

  // OG image: logo branco sobre fundo azul da marca, 1200x630
  if (whiteLogoBuf) {
    const logoForOg = await sharp(whiteLogoBuf)
      .resize({ width: 760, withoutEnlargement: true })
      .toBuffer();
    await sharp({
      create: { width: 1200, height: 630, channels: 4, background: "#2A2270" },
    })
      .composite([{ input: logoForOg, gravity: "center" }])
      .png()
      .toFile("public/og-image.png");
    console.log("og -> public/og-image.png");
  }
}

run().then(() => console.log("done")).catch((e) => {
  console.error(e);
  process.exit(1);
});
