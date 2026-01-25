import { NextResponse } from "next/server";
import OpenAI from "openai";
import fs from "fs/promises";
import path from "path";
import { v4 as uuidv4 } from "uuid";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const data = JSON.parse((formData.get("data") as string) || "{}");

    if (!file) {
      return NextResponse.json(
        { error: "Falta la imagen principal del mueble" },
        { status: 400 }
      );
    }

    // 1️⃣ Guardar imagen subida
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadDir, { recursive: true });

    const buffer = Buffer.from(await file.arrayBuffer());
    const fileName = `${uuidv4()}.png`;
    const filePathMain = path.join(uploadDir, fileName);
    await fs.writeFile(filePathMain, buffer);

    console.log("📸 Imagen principal subida:", filePathMain);

    // 2️⃣ Resolver madera
    const woodLabel = data?.finishes?.woodLabel || "";
    const woodFileName = findWoodImageFileName(woodLabel);
    if (!woodFileName) {
      throw new Error(`No se encontró textura para ${woodLabel}`);
    }

    console.log("🪵 Madera seleccionada:", woodLabel);

    // 3️⃣ GPT-4o SOLO TEXTO (correcto)
    const analysis = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Eres un diseñador industrial experto en muebles de melamina.",
        },
        {
          role: "user",
          content: `
Describe cómo debe verse un mueble fabricado en tablero de melamina
con acabado "${woodLabel}".

Condiciones:
- Melamina: textura plana, repetible, sin relieves naturales
- Estética de catálogo, render realista
- Bordes rectos, fabricación industrial
- No madera maciza
- Vetas impresas, uniformes
`,
        },
      ],
    });

    const analysisText =
      analysis.choices[0]?.message?.content || "";

    console.log("✅ Análisis GPT-4o:", analysisText);

    // 4️⃣ Prompt final para DALL·E
    const prompt = `
Render hiperrealista de un mueble de melamina.

Diseño:
- Basado en un mueble de almacenaje contemporáneo
- Acabado: ${woodLabel}
- Textura de melamina plana, sin relieves
- Fabricación industrial

Detalles técnicos:
${analysisText}

Escena:
- Fondo beige o pastel
- Un único cuadro abstracto minimalista
- Sin plantas, sin personas, sin objetos adicionales
- Iluminación suave, estilo showroom
`;

    // 5️⃣ Generar imagen
    const result = await openai.images.generate({
      model: "dall-e-3",
      prompt,
      size: "1024x1024",
      quality: "standard",
    });

    const imageBase64 = result.data?.[0]?.b64_json;
    if (!imageBase64) {
      throw new Error("No se generó la imagen");
    }

    // 6️⃣ Guardar imagen final
    const outputDir = path.join(process.cwd(), "public", "generated");
    await fs.mkdir(outputDir, { recursive: true });

    const outFile = `${uuidv4()}.png`;
    const outPath = path.join(outputDir, outFile);
    await fs.writeFile(outPath, Buffer.from(imageBase64, "base64"));

    return NextResponse.json({
      imageUrl: `/generated/${outFile}`,
    });
  } catch (err: any) {
    console.error("🔥 Error en /api/generate:", err);
    return NextResponse.json(
      { error: err.message || "Error generando imagen" },
      { status: 500 }
    );
  }
}

function findWoodImageFileName(woodLabel: string): string | null {
  const map: Record<string, string> = {
    "03C Nogal Canaletto": "03C Nogal Canaletto.jpg",
    "03R Cambrian Oak": "03R Cambrian Oak.jpg",
    "04R Olmo Volga": "04R Olmo Volga.jpg",
    "07R Olmo Ontario": "07R Olmo Ontario.jpg",
    "008 Roble Bello": "008 Roble Bello.jpg",
    "08R Olmo Toronto": "08R Olmo Toronto.jpg",
  };

  return map[woodLabel] ?? null;
}
