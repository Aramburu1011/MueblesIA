import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { nombre, email, mensaje } = await req.json();
  console.log("Nueva solicitud de contacto:", { nombre, email, mensaje });
  return NextResponse.json({ message: "Gracias. Te contactaremos en menos de 24h." });
}
