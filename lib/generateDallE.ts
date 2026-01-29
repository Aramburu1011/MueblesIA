import axios from "axios";
import fs from "fs/promises";
import path from "path";
import crypto from "crypto";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY!;

/**
 * Genera una imagen de mueble con la textura indicada y la guarda localmente.
 * Devuelve la ruta pública del archivo (ej: /generated/xxx.png)
 */
export async function generateImageWithDALL_E(imageUrl: string, woodTexture: string) {
  try {
    console.log("🪵 Generando imagen con textura:", woodTexture);

    const prompt = `
      Realistic studio photo of a custom furniture piece made of ${woodTexture} wood.
      Clean white background, soft shadows, natural lighting.
      Focus on design, texture and proportions.
    `;

    const res = await axios.post(
      "https://api.openai.com/v1/images/generations",
      {
        model: "gpt-image-1",
        prompt,
        size: "1024x1024",
        // no mandamos response_format, el modelo devuelve url o b64_json según config del org
      },
      {
        headers: {
          Authorization: `Bearer ${OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = res.data?.data?.[0];
    if (!data) {
      throw new Error("Respuesta vacía de OpenAI");
    }

    let filePath: string;

    // si viene base64
    if (data.b64_json) {
      const buffer = Buffer.from(data.b64_json, "base64");
      const id = crypto.randomUUID();
      const outDir = path.join(process.cwd(), "public", "generated");
      await fs.mkdir(outDir, { recursive: true });
      filePath = path.join(outDir, `${id}.png`);
      await fs.writeFile(filePath, buffer);
      console.log("💾 Imagen guardada desde base64:", filePath);
      return `/generated/${id}.png`;
    }

    // si viene url
    if (data.url) {
      const id = crypto.randomUUID();
      const outDir = path.join(process.cwd(), "public", "generated");
      await fs.mkdir(outDir, { recursive: true });
      const filePathAbs = path.join(outDir, `${id}.png`);
      const img = await axios.get(data.url, { responseType: "arraybuffer" });
      await fs.writeFile(filePathAbs, img.data);
      console.log("💾 Imagen descargada desde URL:", filePathAbs);
      return `/generated/${id}.png`;
    }

    throw new Error("OpenAI no devolvió ni URL ni base64");
  } catch (err: any) {
    console.error("❌ Error al generar la imagen:", err.response?.data || err.message);
    throw new Error("Error al generar la imagen");
  }
}
