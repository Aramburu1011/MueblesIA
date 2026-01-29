export default function Hero() {
  return (
    <section className="relative">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6 py-16">
        <div className="space-y-4">
          <h1 className="text-5xl font-serif text-[#5A422D]">
            Muebles con alma artesanal
          </h1>
          <p className="text-lg text-[#8D6B45]">
            Diseñamos piezas únicas inspiradas en la naturaleza, creadas para tu hogar.
          </p>
          <a href="/catalogo" className="inline-block bg-[#8D6B45] text-white px-6 py-3 rounded-xl hover:bg-[#5A422D] transition">
            Explorar catálogo
          </a>
        </div>

        <div className="h-96 rounded-2xl overflow-hidden shadow-lg border border-[#E9E4DA]">
          <img src="/mueble_tv_oscuro.png" alt="Mueble artesanal Larán" className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  );
}
