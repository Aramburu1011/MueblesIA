// components/HeroLanding.tsx
export default function HeroLanding() {
  return (
    <section className="bg-base-light">
      <div className="container-page py-16 grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <h1 className="text-5xl font-serif text-brand-800">Bienvenido,</h1>
          <p className="text-brand-600 max-w-prose">
            Diseñamos piezas únicas inspiradas en la naturaleza, creadas para tu hogar.
          </p>
          <a
            href="/catalogo"
            className="inline-flex items-center rounded-full bg-brand-800 text-white px-5 py-3 hover:bg-brand-600 transition"
          >
            Inventario
          </a>
        </div>

        {/* Imagen estable, sin fill */}
        <div className="w-full h-80 rounded-2xl overflow-hidden border border-base-dark shadow">
          <img
            src="/mueble_tv_oscuro.png"
            alt="Mueble artesanal Larán"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
