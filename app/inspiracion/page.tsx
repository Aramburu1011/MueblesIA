"use client";

import { useState } from "react";
import InspiracionForm, { InspiracionData } from "@/components/InspiracionForm";

export default function InspiracionPage() {
  const [sending, setSending] = useState(false);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);



  const handleSubmit = async (data: InspiracionData) => {
    setSending(true);
    setError(null);
    setGeneratedUrl(null);

    try {
      const formData = new FormData();
      if (!data.madera) throw new Error("Por favor selecciona un tipo de madera.");
      
      const archivoReal = data.archivos?.[0]?.file;
      if (!archivoReal) throw new Error("Por favor sube una imagen de inspiración.");

      formData.append("madera", data.madera);
      formData.append("file", archivoReal);

      // Aquí es donde conectamos con el servidor
      const response = await fetch("/api/generate", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Error al generar la propuesta.");
      }

      if (result.imageUrl) {
        setGeneratedUrl(result.imageUrl);
      }

    } catch (err: any) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 space-y-10">
        <header>
          <h1 className="text-4xl font-bold text-slate-900">Visualiza tu mueble</h1>
        </header>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <InspiracionForm 
              onSubmit={handleSubmit} 
              sending={sending} 
              successMsg={generatedUrl ? "¡Diseño listo!" : null} 
            />
            {error && <div className="p-4 bg-red-50 text-red-700 rounded-xl">{error}</div>}
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xl min-h-[400px] flex items-center justify-center">
            {sending ? (
              <p className="animate-pulse">Cocinando tu diseño...</p>
            ) : generatedUrl ? (
              <img src={generatedUrl} alt="Resultado" className="rounded-lg w-full" />
            ) : (
              <p className="text-slate-400">El resultado aparecerá aquí</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}