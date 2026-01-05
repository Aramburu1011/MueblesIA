// components/FAQ.tsx
"use client";
import { useState } from "react";

const faqs = [
  {
    q: "¿Cómo os paso mi idea o referencias?",
    a: "Desde la página de Inspiración puedes subir imágenes y un mensaje con medidas aproximadas. Te respondemos con una propuesta.",
  },
  {
    q: "¿Hacéis montaje?",
    a: "Sí, ofrecemos entrega e instalación opcional según la zona. Te lo indicamos en la propuesta.",
  },
  {
    q: "¿Plazos de fabricación?",
    a: "Dependen del diseño y materiales, normalmente entre 3 y 6 semanas tras confirmar la propuesta.",
  },
  {
    q: "¿Trabajáis con iluminación integrada?",
    a: "Sí, diseñamos iluminación LED cálida, con canalización oculta y fuentes de alimentación discretas.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-base-light">
      <div className="container-page py-14">
        <h2 className="text-3xl font-serif text-brand-800 text-center mb-8">Preguntas frecuentes</h2>
        <div className="mx-auto max-w-3xl divide-y divide-base-dark/40 bg-white rounded-2xl border shadow-sm">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex justify-between items-center p-5 text-left"
                >
                  <span className="font-medium text-brand-800">{f.q}</span>
                  <span className="text-brand-600">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-gray-600">{f.a}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
