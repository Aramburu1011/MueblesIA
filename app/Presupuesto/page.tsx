"use client";

import { useState } from "react";
import PresupuestoForm, {
  PresupuestoData,
} from "@/components/PresupuestoForm";

export default function PresupuestoPage() {
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(data: PresupuestoData) {
    setSending(true);
    setSuccess(null);

    // 👉 Aquí más adelante conectaremos con tu API / email
    console.log("Solicitud de presupuesto:", data);
    await new Promise((r) => setTimeout(r, 800));

    setSending(false);
    setSuccess("Hemos recibido tu solicitud. Te responderemos en 24-48h.");
  }

  return (
    <section className="bg-base-light min-h-screen">
      <div className="container-page py-12 space-y-10">
        <header className="space-y-4 max-w-3xl">
          <div className="text-xs uppercase tracking-widest text-brand-600">
            Pide presupuesto
          </div>
          <h1 className="text-4xl md:text-5xl font-serif text-brand-800">
            Cuéntanos tu espacio y te proponemos el mueble ideal
          </h1>
          <p className="text-brand-600">
            Trabajamos con tus medidas reales, tu inspiración y tu presupuesto
            orientativo. A partir de ahí diseñamos con IA una propuesta de
            mueble a medida que encaje con tu hogar y tu forma de vivir.
          </p>
        </header>

        <div className="grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-10 items-start">
          {/* Columna izquierda: formulario */}
          <div>
            <PresupuestoForm
              onSubmit={handleSubmit}
              sending={sending}
              successMsg={success}
            />
          </div>

          {/* Columna derecha: texto explicativo */}
          <aside className="space-y-6">
            <div className="bg-white rounded-2xl border border-base-dark/30 shadow-sm p-6 space-y-3">
              <h2 className="text-2xl font-serif text-brand-800">
                Qué hacemos con tu solicitud
              </h2>
              <ol className="grid gap-3 text-sm text-gray-700">
                <li>
                  <span className="font-medium text-brand-800">1. Revisamos</span>{" "}
                  tus medidas, tu inspiración y tu presupuesto.
                </li>
                <li>
                  <span className="font-medium text-brand-800">2. Diseñamos</span>{" "}
                  con IA una propuesta de mueble ajustada a tu espacio.
                </li>
                <li>
                  <span className="font-medium text-brand-800">3. Te escribimos</span>{" "}
                  para comentar opciones de materiales, acabados y precio final.
                </li>
              </ol>
            </div>

            <div className="bg-white rounded-2xl border border-base-dark/30 shadow-sm p-6 space-y-2 text-sm text-gray-700">
              <h3 className="font-medium text-brand-800">
                ¿Qué tipo de muebles hacemos?
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Muebles de TV para salones pequeños.</li>
                <li>Zapateros y almacenaje para entradas y pasillos.</li>
                <li>Vitrinas, estanterías y módulos con iluminación integrada.</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
