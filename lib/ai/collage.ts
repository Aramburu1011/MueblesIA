import sharp from "sharp";
async function createCollage(mainBuffer: Buffer, swatchBuffer: Buffer): Promise<Buffer> {
  const main = sharp(mainBuffer);
  const meta = await main.metadata();

  if (!meta.width || !meta.height) {
    throw new Error("No se pudieron leer las dimensiones de la imagen principal");
  }

  const SWATCH_SIZE = 160;
  const MARGIN = 32;

  const swatch = await sharp(swatchBuffer)
    .resize(SWATCH_SIZE, SWATCH_SIZE, { fit: "cover" })
    .toBuffer();

  return sharp({
    create: {
      width: meta.width,
      height: meta.height,
      channels: 3,
      background: "#ffffff",
    },
  })
    .composite([
      { input: mainBuffer, top: 0, left: 0 },
      {
        input: swatch,
        top: MARGIN,
        left: meta.width - SWATCH_SIZE - MARGIN,
      },
    ])
    .png()
    .toBuffer();
}
