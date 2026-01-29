// app/nosotros/page.tsx
import Equipo from "@/components/Equipo";

export default function NosotrosPage() {
  return (
    <section className="bg-base-light">
      <div className="container-page py-16 space-y-12">
        {/* Hero de página */}
        <header className="space-y-3">
          <div className="text-xs uppercase tracking-widest text-brand-600">Sobre Larán</div>
          <h1 className="text-4xl md:text-5xl font-serif text-brand-800">Quiénes somos</h1>
          <p className="text-brand-600 max-w-2xl">
            Muebles a medida con alma artesanal. Diseñamos con y para personas, cuidando los materiales,
            la funcionalidad y la estética para que todo encaje en tu hogar.
          </p>
        </header>

        {/* Bloque 2 columnas: texto + imagen */}
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-5">
            <h2 className="text-2xl font-serif text-brand-800">Nuestra filosofía</h2>
            <p className="text-brand-600">
              Seleccionamos maderas certificadas y trabajamos con proveedores cercanos. Nos implicamos en
              cada fase: idea, medición, diseño, fabricación e instalación. Queremos piezas honestas,
              duraderas y bellas, con soluciones reales a tus necesidades.
            </p>
            <ul className="grid gap-3">
              <li className="flex gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-600" />
                <span className="text-brand-800">Proyectos 100% personalizados</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-600" />
                <span className="text-brand-800">Acabados y herrajes de alta calidad</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-600" />
                <span className="text-brand-800">Instalación y servicio postventa</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl overflow-hidden border border-base-dark shadow">
            <img src="/Nogal_oscuro.jpg" alt="Detalle de nogal oscuro" className="w-full h-[380px] object-cover" />
          </div>
        </div>

        {/* Línea temporal simple */}
        <div className="space-y-6">
          <h2 className="text-2xl font-serif text-brand-800">Nuestro camino</h2>
          <ol className="relative border-s border-base-dark/40 pl-6 space-y-6">
            <li>
              <div className="absolute -start-1.5 mt-1.5 h-3 w-3 rounded-full bg-brand-600" />
              <div className="font-medium text-brand-800">2019 — Los primeros proyectos</div>
              <div className="text-sm text-gray-600">Arrancamos con muebles para amigos y familia, centrados en calidad y detalle.</div>
            </li>
            <li>
              <div className="absolute -start-1.5 mt-1.5 h-3 w-3 rounded-full bg-brand-600" />
              <div className="font-medium text-brand-800">2021 — Taller y proveedores locales</div>
              <div className="text-sm text-gray-600">Consolidamos procesos y nos aliamos con carpinterías cercanas.</div>
            </li>
            <li>
              <div className="absolute -start-1.5 mt-1.5 h-3 w-3 rounded-full bg-brand-600" />
              <div className="font-medium text-brand-800">2024 — Iluminación integrada</div>
              <div className="text-sm text-gray-600">Integramos luz cálida y soluciones cableadas ocultas en diseño.</div>
            </li>
          </ol>
        </div>

        {/* Equipo */}
        <Equipo />

        {/* Cierre / CTA */}
        <div className="rounded-2xl border border-base-dark bg-white p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
          <div>
            <div className="text-sm uppercase tracking-widest text-brand-600">¿Empezamos?</div>
            <div className="text-xl font-serif text-brand-800">Cuéntanos tu idea y la hacemos realidad</div>
          </div>
          <a href="/inspiracion" className="inline-flex rounded-full bg-brand-800 text-white px-6 py-3 hover:bg-brand-600 transition">
            Enviar inspiración
          </a>
        </div>
      </div>
    </section>
  );
}
