// app/api/generate/route.ts
import { NextResponse } from "next/server";
import {
  buildPositivePrompt,
  NEGATIVE_PROMPT,
  type FurnitureType,
  type WoodType,
  type HandleType,
  type LegType,
} from "@/lib/ai/prompts";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function similarityToControlStrength(similarity01: number) {
  // similarity01: 0..1
  // 0 = libre (menos parecido), 1 = muy parecido
  // rangos razonables para structure:
  return clamp(0.2 + similarity01 * 0.7, 0.2, 0.9); // 0.2..0.9
}

function aspectRatioByFurniture(type: FurnitureType) {
  // Ajuste simple para MVP
  if (type === "armario_tv") return "16:9";
  if (type === "armario_vitrina") return "3:4";
  return "3:2";
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.STABILITY_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Falta STABILITY_API_KEY en .env.local" },
        { status: 500 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const dataStr = formData.get("data") as string | null;

    if (!file) {
      return NextResponse.json({ error: "No se ha enviado ningún archivo (file)" }, { status: 400 });
    }
    if (!dataStr) {
      return NextResponse.json({ error: "No se ha enviado el JSON (data)" }, { status: 400 });
    }

    const data = JSON.parse(dataStr) as {
      furnitureType: FurnitureType;
      dimensionsCm?: { alto?: number | null; largo?: number | null; ancho?: number | null; profundidad?: number | null };
      finishes?: { woodType?: WoodType; handles?: HandleType; legs?: LegType };
      style?: "mvp_v1";
      userPrompt?: string;          // "describe tu mueble perfecto"
      similarity?: number;          // 0..1 (slider)
    };

    const furnitureType = (data.furnitureType || "otro") as FurnitureType;
    const woodType = (data.finishes?.woodType || "sin_preferencia") as WoodType;
    const handles = (data.finishes?.handles || "sin_preferencia") as HandleType;
    const legs = (data.finishes?.legs || "sin_preferencia") as LegType;
    const style = data.style || "mvp_v1";

    const similarity01 = typeof data.similarity === "number" ? clamp(data.similarity, 0, 1) : 0.75;
    const control_strength = similarityToControlStrength(similarity01);

    const prompt = buildPositivePrompt({
      furnitureType,
      style,
      woodType,
      handles,
      legs,
      dimensionsCm: data.dimensionsCm,
      userPrompt: data.userPrompt,
    });

    const negative_prompt = NEGATIVE_PROMPT;

    // Stability: Control -> Structure (image-to-image con estructura)
    const url = "https://api.stability.ai/v2beta/stable-image/control/structure";

    const out = new FormData();
    out.append("image", file);
    out.append("prompt", prompt);
    out.append("negative_prompt", negative_prompt);
    out.append("control_strength", String(control_strength));
    out.append("output_format", "png");
    out.append("aspect_ratio", aspectRatioByFurniture(furnitureType));

    const resp = await fetch(url, {
      method: "POST",
      headers: {
        Accept: "image/*",
        Authorization: `Bearer ${apiKey}`,
      },
      body: out,
    });

    if (!resp.ok) {
      const text = await resp.text().catch(() => "");
      return NextResponse.json(
        {
          error: "Error en Stability API",
          status: resp.status,
          details: text?.slice(0, 1500),
        },
        { status: 500 }
      );
    }

    const arrayBuffer = await resp.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");
    const imageUrl = `data:image/png;base64,${base64}`;

    return NextResponse.json({
      ok: true,
      imageUrl,
      meta: {
        furnitureType,
        control_strength,
        similarity: similarity01,
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Fallo en /api/generate", details: String(err?.message || err) },
      { status: 500 }
    );
  }
}
