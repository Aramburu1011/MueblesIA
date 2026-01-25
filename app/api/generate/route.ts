import { NextResponse } from "next/server";
import { VertexAI } from "@google-cloud/vertexai";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const furnitureFile = formData.get("file") as File | null;
    const textureFile = formData.get("texture") as File | null;

    if (!furnitureFile || !textureFile) {
      return NextResponse.json(
        { error: "Faltan archivos" },
        { status: 400 }
      );
    }

    const furnitureB64 = Buffer.from(
      await furnitureFile.arrayBuffer()
    ).toString("base64");

    const textureB64 = Buffer.from(
      await textureFile.arrayBuffer()
    ).toString("base64");

    const vertexAI = new VertexAI({
      project: process.env.GOOGLE_CLOUD_PROJECT!,
      location: "us-central1",
    });

    // ⚠️ Imagen 3 SIEMPRE desde preview
    const model = vertexAI.preview.getGenerativeModel({
      model: "imagen-3.0-generate-001",
    });

    const prompt = `
Photorealistic furniture product render.

TASK:
Apply the provided melamine texture to the reference furniture image.

STRICT RULES:
- Keep EXACT geometry, proportions, doors, handles and legs.
- Do NOT redesign or reinterpret the furniture.
- Material is melamine board, flat printed texture.
- No wood relief, no deep grain, no sculpted details.
- Industrial, manufacturable furniture.

SCENE:
- Neutral beige background
- Minimal context
- No people
- No animals
- Soft catalog lighting
`;

    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: furnitureFile.type || "image/jpeg",
                data: furnitureB64,
              },
            },
            {
              inlineData: {
                mimeType: textureFile.type || "image/jpeg",
                data: textureB64,
              },
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.2,
      },
    });

    const response = result.response;

    const imagePart = response.candidates?.[0]?.content?.parts?.find(
      (p: any) => p.inlineData
    );

    if (!imagePart?.inlineData?.data) {
      throw new Error("Imagen no generada por Imagen 3");
    }

    return NextResponse.json({
      imageUrl: `data:image/png;base64,${imagePart.inlineData.data}`,
    });
  } catch (err: any) {
    console.error("❌ Error en Imagen 3:", err);
    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    );
  }
}
