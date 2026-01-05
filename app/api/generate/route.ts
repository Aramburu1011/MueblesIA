import { NextResponse } from "next/server";
import path from "path";
import { promises as fs } from "fs";
import crypto from "crypto";

import {
  BASE_PROMPT,
  FURNITURE_PROMPTS,
  WOOD_PROMPTS,
  HANDLE_PROMPTS,
  LEG_PROMPTS,
  NEGATIVE_PROMPT,
} from "@/lib/ai/prompts";

export const runtime = "nodejs"; // necesario para fs
export const dynamic = "force-dynamic";

type FurnitureType = keyof typeof FURNITURE_PROMPTS;
type WoodType = keyof typeof WOOD_PROMPTS;
type HandleType = keyof typeof HANDLE_PROMPTS;
type LegType = keyof typeof LEG_PROMPTS;

type GenerateData = {
  furnitureType: FurnitureType;
  dimensionsCm?: {
    alto?: number | null;
    largo?: number | null;
    ancho?: number | null;
    profundidad?: number | null;
  };
  finishes?: {
    woodType?: WoodType | null;
    handles?: HandleType | null;
    legs?: LegType | null;
  };
  style?: string;
};

function buildDimensionsBlock(dim?: GenerateData["dimensionsCm"]) {
  if (!dim) return "";

  const lines: string[] = [];
  if (dim.alto != null) lines.push(`- Height: ${dim.alto} cm`);
  if (dim.largo != null) lines.push(`- Width/Length: ${dim.largo} cm`);
  if (dim.ancho != null) lines.push(`- Width: ${dim.ancho} cm`);
  if (dim.profundidad != null) lines.push(`- Depth: ${dim.profundidad} cm`);

  if (lines.length === 0) return "";
  return `\nApproximate dimensions (cm):\n${lines.join("\n")}\n`;
}

function buildPrompt(data: GenerateData) {
  const furnitureType: FurnitureType =
    (data.furnitureType as FurnitureType) || "otro";

  let prompt = BASE_PROMPT + "\n" + (FURNITURE_PROMPTS[furnitureType] ?? FURNITURE_PROMPTS.otro);

  const wood = data.finishes?.woodType ?? null;
  const handles = data.finishes?.handles ?? null;
  const legs = data.finishes?.legs ?? null;

  if (wood && WOOD_PROMPTS[wood]) prompt += "\n" + WOOD_PROMPTS[wood];
  if (handles && HANDLE_PROMPTS[handles]) prompt += "\n" + HANDLE_PROMPTS[handles];
  if (legs && LEG_PROMPTS[legs]) prompt += "\n" + LEG_PROMPTS[legs];

  prompt += buildDimensionsBlock(data.dimensionsCm);

  return prompt.trim();
}

async function ensureDir(dirPath: string) {
  try {
    await fs.mkdir(dirPath, { recursive: true });
  } catch {
    // ignore
  }
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.STABILITY_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Falta STABILITY_API_KEY en variables de entorno." },
        { status: 500 }
      );
    }

    // 1) Recibir multipart: file + data(JSON string)
    const form = await req.formData();

    const file = form.get("file");
    const dataRaw = form.get("data");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No se ha recibido 'file' (imagen) en el form-data." },
        { status: 400 }
      );
    }

    if (typeof dataRaw !== "string") {
      return NextResponse.json(
        { error: "No se ha recibido 'data' (JSON string) en el form-data." },
        { status: 400 }
      );
    }

    const contentType = file.type || "";
    const isImage =
      contentType === "image/jpeg" ||
      contentType === "image/jpg" ||
      contentType === "image/png" ||
      contentType === "image/webp";

    if (!isImage) {
      return NextResponse.json(
        { error: "Formato no válido. Sube JPG/PNG/WEBP." },
        { status: 400 }
      );
    }

    const data: GenerateData = JSON.parse(dataRaw);

    // 2) Construir prompt final
    const prompt = buildPrompt(data);

    // Ajustes MVP (puedes variar por furnitureType si quieres)
    const controlStrength = 0.8;
    const outputFormat = "png";

    // 3) Llamar a Stability (Control / Structure)
    const stabilityForm = new FormData();
    stabilityForm.append("image", file, file.name);
    stabilityForm.append("prompt", prompt);
    stabilityForm.append("negative_prompt", NEGATIVE_PROMPT);
    stabilityForm.append("control_strength", String(controlStrength));
    stabilityForm.append("output_format", outputFormat);

    const stabilityRes = await fetch(
      "https://api.stability.ai/v2beta/stable-image/control/structure",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          Accept: "image/*",
        },
        body: stabilityForm,
      }
    );

    if (!stabilityRes.ok) {
      const errText = await stabilityRes.text().catch(() => "");
      return NextResponse.json(
        {
          error: "Error llamando a Stability.",
          status: stabilityRes.status,
          details: errText,
        },
        { status: 502 }
      );
    }

    // 4) Guardar la imagen en /public/generated (MVP local)
    const bytes = await stabilityRes.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const id = crypto.randomUUID();
    const filename = `${id}.${outputFormat}`;

    const outDir = path.join(process.cwd(), "public", "generated");
    await ensureDir(outDir);

    const outPath = path.join(outDir, filename);
    await fs.writeFile(outPath, buffer);

    // 5) Respuesta a la web
    const imageUrl = `/generated/${filename}`;

    return NextResponse.json({
      requestId: id,
      imageUrl,
      meta: {
        controlStrength,
        furnitureType: data.furnitureType,
      },
    });
  } catch (e: any) {
    return NextResponse.json(
      { error: "Error interno", details: e?.message ?? String(e) },
      { status: 500 }
    );
  }
}
