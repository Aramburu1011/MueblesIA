"use client";

import { useState } from "react";
import InspiracionForm, { InspiracionData } from "@/components/InspiracionForm";

export default function InspiracionPage() {
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(data: InspiracionData) {
    setSending(true);
    setSuccess(null);

    // Por ahora solo simulamos envío
    console.log("Solicitud (presupuesto):", data);
    await new Promise((r) => setTimeout(r, 800));

    setSending(false);
    setSuccess("¡Recibido! Te contactaremos con una propuesta y presupuesto.");
  }

  return (
    <section className="bg-base-light">
      <div className="container-page py-12 space-y-10">
        {/* 1) Cabecera a ancho completo */}
        <header className="space-y-4">
          <div className="text-xs uppercase tracking-widest text-brand-600">
            Presupuesto
          </div>

          <h1 className="text-4xl md:text-6xl font-serif text-brand-800 leading-tight">
            Cuéntanos tu idea y la convertimos en un mueble a medida
          </h1>

          <p className="text-brand-600 text-lg md:text-xl max-w-none">
            Envíanos tu inspiración y las medidas de tu espacio. Diseñamos con IA una propuesta adaptada
            a tus gustos y te damos un presupuesto realista (con opción de iluminación integrada).
          </p>
        </header>

        {/* 2) Bloque inferior: formulario izquierda + cómo funciona derecha */}
        <div className="grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] gap-10 items-start">
          {/* Izquierda: Formulario */}
          <div className="bg-white/0">
            <InspiracionForm
              onSubmit={handleSubmit}
              sending={sending}
              successMsg={success}
            />
          </div>

          {/* Derecha: Cómo funciona */}
          <aside className="lg:sticky lg:top-24 space-y-6">
            <div className="bg-white rounded-2xl border border-base-dark/30 shadow-sm p-6 space-y-4">
              <h2 className="text-2xl font-serif text-brand-800">
                Cómo funciona
              </h2>

              <ol className="grid gap-4 text-sm text-gray-700">
                <li className="flex gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-200 text-brand-800 font-semibold">
                    1
                  </span>
                  <div>
                    <div className="font-medium text-brand-800">
                      Envíanos tu inspiración
                    </div>
                    <div className="text-gray-500">
                      Fotos, capturas, bocetos o PDF.
                    </div>
                  </div>
                </li>

                <li className="flex gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-200 text-brand-800 font-semibold">
                    2
                  </span>
                  <div>
                    <div className="font-medium text-brand-800">
                      Indica medidas y preferencias
                    </div>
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
                    <div className="font-medium text-brand-800">
                      Propuesta + presupuesto
                    </div>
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
                Si tienes un hueco concreto, sube una foto del espacio y añade
                ancho/alto/fondo aproximados. Con eso afinamos muchísimo.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
