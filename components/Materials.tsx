// components/Materials.tsx
export default function Materials() {
  const items = [
    { title: "Madera clara", img: "/Madera_clara.jpg" },
    { title: "Madera miel",  img: "/Madera_miel.jpg" },
    { title: "Nogal oscuro", img: "/Nogal_oscuro.jpg" },
    { title: "Roble claro",  img: "/roble_claro.jpg" }, // este va en minúsculas si el archivo es así
  ];

  return (
    <section className="bg-base-light">
      <div className="container-page py-14">
        <h2 className="text-3xl font-serif text-brand-800 text-center mb-8">
          Materiales y acabados
        </h2>

        <div className="grid gap-6 md:grid-cols-4">
          {items.map((it) => (
            <div
              key={it.title}
              className="bg-white rounded-2xl border overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <div className="w-full h-40">
                <img
                  src={it.img}
                  alt={it.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-4 text-center">
                <div className="font-medium text-brand-800">{it.title}</div>
                <div className="text-xs text-gray-500">Acabado natural</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
