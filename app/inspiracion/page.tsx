"use client";

import { useState } from "react";
import InspiracionForm, { InspiracionData } from "@/components/InspiracionForm";

export default function InspiracionPage() {
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [budget, setBudget] = useState<any | null>(null);

  async function handleSubmit(data: InspiracionData) {
    setSending(true);
    setSuccess(null);
    setGeneratedUrl(null);
    setBudget(null);

    try {
      // 1️⃣ Elegir la primera imagen válida
      const firstImage =
        data?.archivos?.[0]?.file && data.archivos[0].file.type?.startsWith("image/")
          ? data.archivos[0].file
          : null;

      if (!firstImage) {
        alert("Por favor, sube al menos una imagen para generar la propuesta.");
        setSending(false);
        return;
      }

      // 2️⃣ Mapear tipo de mueble a tu estructura interna
      const furnitureTypeMap: Record<string, string> = {
        "Armario/Vitrina": "armario_vitrina",
        "Armario TV": "armario_tv",
        Zapatero: "zapatero",
        Otro: "otro",
        "": "otro",
      };

      // 3️⃣ Construir el payload
      const payload = {
        furnitureType: furnitureTypeMap[data.tipoMueble ?? ""] ?? "otro",
        dimensionsCm: {
          alto: data.alto ? Number(data.alto) : null,
          largo: data.largo ? Number(data.largo) : null,
          ancho: data.ancho ? Number(data.ancho) : null,
          profundidad: data.profundidad ? Number(data.profundidad) : null,
        },
        finishes: {
          woodLabel: data.madera ?? "",
        },
      };

      // 4️⃣ Enviar a /api/generate (multipart form)
      const formData = new FormData();
      formData.append("file", firstImage, firstImage.name);
      formData.append("data", JSON.stringify(payload));

      const res = await fetch("/api/generate", {
        method: "POST",
        body: formData,
      });

      const json = await res.json().catch(() => ({}));

      if (!res.ok) {
        console.error("Error /api/generate:", json);
        throw new Error(json?.details || json?.error || "Error generando imagen");
      }

      // 5️⃣ Mostrar imagen y presupuesto
      setGeneratedUrl(json.imageUrl);
      setSuccess("¡Generado! Te contactaremos con una propuesta y presupuesto.");

      if (json.budget) {
        console.log("💶 Presupuesto estimado:", json.budget);
        setBudget(json.budget);
      }
    } catch (err: any) {
      console.error(err);
      setSuccess(null);
      alert(err?.message ?? "Error");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="bg-base-light min-h-screen">
      <div className="container-page py-12 space-y-10">
        {/* 🧭 Cabecera */}
        <header className="space-y-4">
          <div className="text-xs uppercase tracking-widest text-brand-600">
            Presupuesto
          </div>

          <h1 className="text-4xl md:text-6xl font-serif text-brand-800 leading-tight">
            Cuéntanos tu idea y la convertimos en un mueble a medida
          </h1>

          <p className="text-brand-600 text-lg md:text-xl max-w-none">
            Envíanos tu inspiración y las medidas de tu espacio. Diseñamos con IA
            una propuesta adaptada a tus gustos y te damos un presupuesto realista
            (con opción de iluminación integrada).
          </p>
        </header>

        {/* 🧩 Bloque principal */}
        <div className="grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] gap-10 items-start">
          {/* 📋 Formulario */}
          <div>
            <InspiracionForm onSubmit={handleSubmit} sending={sending} successMsg={success} />

            {/* 🖼️ Resultado: imagen generada */}
            <div className="mt-6 bg-white rounded-2xl border border-base-dark/30 shadow-sm p-4">
              <div className="text-sm text-brand-800 font-medium mb-3">
                {sending
                  ? "Generando propuesta personalizada..."
                  : generatedUrl
                  ? "Propuesta generada"
                  : "Esperando propuesta"}
              </div>

              {sending && (
                <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                  <svg
                    className="animate-spin h-8 w-8 mb-3 text-brand-600"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8z"
                    ></path>
                  </svg>
                  <p className="text-sm text-center max-w-xs">
                    Estamos generando tu diseño con la textura seleccionada...
                  </p>
                </div>
              )}

              {!sending && generatedUrl && (
                <div className="relative group">
                  <img
                    src={generatedUrl}
                    alt="Propuesta generada"
                    className="w-full rounded-xl transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <a
                    href={generatedUrl}
                    download
                    className="absolute bottom-3 right-3 bg-brand-600 text-white text-xs px-3 py-1.5 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Descargar
                  </a>
                </div>
              )}

              {!sending && !generatedUrl && (
                <div className="text-sm text-gray-500 py-4">
                  Sube una imagen de inspiración para generar una propuesta visual.
                </div>
              )}
            </div>

            {/* 💶 Presupuesto estimado */}
            {budget && (
              <div className="mt-6 bg-white rounded-2xl border border-base-dark/30 shadow-sm p-4">
                <div className="text-sm text-brand-800 font-medium mb-2">
                  Presupuesto estimado
                </div>
                <p className="text-gray-700">
                  Superficie total: {budget.estimatedAreaM2} m²
                </p>
                <p className="text-gray-700">
                  Coste materiales: {budget.materialCost} €
                </p>
                <p className="font-semibold text-brand-800">
                  Total estimado: {budget.total} €
                </p>
              </div>
            )}
          </div>

          {/* 📘 Lateral: Cómo funciona */}
          <aside className="lg:sticky lg:top-24 space-y-6">
            <div className="bg-white rounded-2xl border border-base-dark/30 shadow-sm p-6 space-y-4">
              <h2 className="text-2xl font-serif text-brand-800">Cómo funciona</h2>

              <ol className="grid gap-4 text-sm text-gray-700">
                <li className="flex gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-200 text-brand-800 font-semibold">
                    1
                  </span>
                  <div>
                    <div className="font-medium text-brand-800">Envíanos tu inspiración</div>
                    <div className="text-gray-500">Fotos, capturas o bocetos.</div>
                  </div>
                </li>

                <li className="flex gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-200 text-brand-800 font-semibold">
                    2
                  </span>
                  <div>
                    <div className="font-medium text-brand-800">Indica medidas y preferencias</div>
                    <div className="text-gray-500">
                      Material, iluminación y presupuesto orientativo.
                    </div>
                  </div>
                </li>

                <li className="flex gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-200 text-brand-800 font-semibold">
                    3
                  </span>
                  <div>
                    <div className="font-medium text-brand-800">Propuesta + presupuesto</div>
                    <div className="text-gray-500">
                      Te contactamos con opciones y precio final.
                    </div>
                  </div>
                </li>
              </ol>

              <div className="pt-2 text-xs text-gray-500">
                Normalmente respondemos en 24–48h laborables.
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-base-dark/30 shadow-sm p-6 space-y-2 text-sm text-gray-700">
              <h3 className="font-medium text-brand-800">Consejo rápido</h3>
              <p className="text-gray-600">
                Si tienes un hueco concreto, sube una foto del espacio y añade ancho/alto/fondo
                aproximados. Con eso afinamos muchísimo.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
