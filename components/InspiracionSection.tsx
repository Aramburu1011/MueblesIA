// components/InspiracionSection.tsx
import Link from "next/link";

export default function InspiracionSection() {
  return (
    <section className="bg-base-light">
      <div className="container-page py-16 grid lg:grid-cols-2 gap-10 items-center">
        {/* Texto */}
        <div className="space-y-6">
          <div>
            <div className="text-xs uppercase tracking-widest text-brand-600">
              Presupuesto a medida
            </div>
            <h2 className="mt-2 text-4xl font-serif text-brand-800">
              Pide tu presupuesto en 2 minutos
            </h2>
          </div>

          <p className="text-brand-600 max-w-prose">
            Envíanos tu inspiración y las medidas de tu espacio. Diseñamos con IA una propuesta
            adaptada a tus gustos y te damos un presupuesto realista para tu hogar (con opción de
            iluminación integrada).
          </p>

          {/* Pasos */}
          <ol className="grid gap-3">
            <li className="flex gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-200 text-brand-800 font-semibold">
                1
              </span>
              <div>
                <div className="font-medium text-brand-800">Cuéntanos qué necesitas</div>
                <div className="text-sm text-gray-500">Tipo de mueble, medidas y estilo.</div>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-200 text-brand-800 font-semibold">
                2
              </span>
              <div>
                <div className="font-medium text-brand-800">Sube tu inspiración</div>
                <div className="text-sm text-gray-500">Fotos, bocetos o PDF con plano.</div>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-200 text-brand-800 font-semibold">
                3
              </span>
              <div>
                <div className="font-medium text-brand-800">Te enviamos propuesta + precio</div>
                <div className="text-sm text-gray-500">Materiales, acabados, iluminación y coste.</div>
              </div>
            </li>
          </ol>

          <div className="pt-2">
            <Link
              href="/inspiracion"
              className="inline-flex items-center gap-2 rounded-full bg-brand-800 text-white px-6 py-3 hover:bg-brand-600 transition"
            >
              Pedir presupuesto
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="opacity-90">
                <path
                  d="M5 12h14M13 5l7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>

        {/* Collage */}
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-1 row-span-2 rounded-2xl overflow-hidden border border-base-dark shadow">
            <img
              src="/mueble_tv_oscuro.png"
              alt="Mueble a medida Larán"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="rounded-2xl overflow-hidden border border-base-dark shadow">
            <img
              src="/vitrina_madera_clara.png"
              alt="Vitrina a medida Larán"
              className="w-full h-48 object-cover"
            />
          </div>

          <div className="rounded-2xl overflow-hidden border border-base-dark shadow">
            <img
              src="/zapatero_blanco.png"
              alt="Zapatero a medida Larán"
              className="w-full h-48 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
