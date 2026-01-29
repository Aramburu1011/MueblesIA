// app/api/generate/route.ts
import { NextResponse } from "next/server";
import { GoogleAuth } from "google-auth-library";
import path from "path";
import fs from "fs";

export const runtime = "nodejs";
export const maxDuration = 60;

const LOCATION = "us-central1";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const wood = (formData.get("madera") as string) || "oak wood";

    console.log("GOOGLE_APPLICATION_CREDENTIALS =", process.env.GOOGLE_APPLICATION_CREDENTIALS);
console.log("exists =", !!process.env.GOOGLE_APPLICATION_CREDENTIALS && fs.existsSync(process.env.GOOGLE_APPLICATION_CREDENTIALS));


    // 1. Cargar credenciales
    const keyFilePath = path.join(process.cwd(), "google-credentials.json");
    if (!keyFilePath || !fs.existsSync(keyFilePath)) {
      throw new Error("❌ CHECK A: credenciales NO encontradas");
    }


    const credentials = JSON.parse(fs.readFileSync(keyFilePath, "utf-8"));
    const projectId = credentials.project_id;

    // 2. Obtener token OAuth
    const auth = new GoogleAuth({
      keyFilename: keyFilePath,
      scopes: "https://www.googleapis.com/auth/cloud-platform",
    });
    const client = await auth.getClient();
    const token = (await client.getAccessToken()).token;

    // 3. Endpoint Imagen 3 (GENERATE)
    const url = `https://${LOCATION}-aiplatform.googleapis.com/v1/projects/${projectId}/locations/${LOCATION}/publishers/google/models/imagen-3.0-generate-001:predict`;

    // 4. Payload MÍNIMO y VÁLIDO
    const payload = {
      instances: [
        {
          prompt: `
High-quality studio product photo of a modern wooden furniture piece.
Material: ${wood}.
Photorealistic, clean lighting, neutral background.
`,
        },
      ],
      parameters: {
        sampleCount: 1,
      },
    };

    // 5. Llamada a Vertex AI
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok) {
      console.error("❌ Google API error:", JSON.stringify(result, null, 2));
      throw new Error("Error generando imagen con Imagen 3");
    }

  const prediction = result.predictions?.[0];

  const imageB64 =
    prediction?.bytesBase64 ||
    prediction?.bytesBase64Encoded ||
    prediction?.image?.bytesBase64 ||
    prediction?.image?.bytesBase64Encoded ||
    prediction?.images?.[0]?.bytesBase64 ||
    prediction?.images?.[0]?.bytesBase64Encoded;

  if (!imageB64) {
    console.error("🔎 RESPUESTA COMPLETA DE IMAGEN:", JSON.stringify(result, null, 2));
    throw new Error("No se recibió imagen en la respuesta (estructura inesperada)");
    console.log("📦 RAW IMAGEN RESPONSE:", JSON.stringify(result, null, 2));

  }


    return NextResponse.json({
      imageUrl: `data:image/png;base64,${imageB64}`,
    });
  } catch (err: any) {
    console.error("❌ ERROR REAL:", err);
    return NextResponse.json(
      { error: err.message || "error desconocido" },
      { status: 500 }
    );
  }
}
