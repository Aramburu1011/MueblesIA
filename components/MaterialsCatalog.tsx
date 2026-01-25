// components/MaterialsCatalog.tsx

type Wood = {
  id: string;
  name: string;
  description: string;
  image: string;
};

const woods: Wood[] = [
  {
    id: "roble-bello",
    name: "Roble Bello",
    description: "Roble mallado de tono muy claro, ligeramente rosáceo.",
    image: "/Materiales/Maderas/008 Roble Bello.jpg",
  },
  {
    id: "nogal-canaletto",
    name: "Nogal Canaletto",
    description:
      "Diseño clásico de nogal donde predominan las vetas malladas y un tono intenso.",
    image: "/Materiales/Maderas/03C Nogal Canaletto.jpg",
  },
  {
    id: "cambrian-oak",
    name: "Cambrian Oak",
    description:
      "Combina vetas alargadas, medias catedrales suaves y nudos discretos. Tonalidad cálida con matices beige-grisáceos. Acabado Atlas con contrastes mate y brillo.",
    image: "/Materiales/Maderas/03R Cambrian Oak.jpg",
  },
  {
    id: "atlas-olmo-volga",
    name: "Atlas (Olmo Volga)",
    description:
      "Diseño de olmo lineal, armónico y elegante. Idóneo para mobiliario moderno y funcional gracias a su tono grisáceo.",
    image: "/Materiales/Maderas/04R Olmo Volga.jpg",
  },
  {
    id: "olmo-ontario",
    name: "Olmo Ontario",
    description:
      "Olmo mallado de tono oscuro. Efecto logrado por la estrechez del canal y el juego óptico de sombras, potenciado por la linealidad de la textura Etna.",
    image: "/Materiales/Maderas/07R Olmo Ontario.jpg",
  },
  {
    id: "olmo-toronto",
    name: "Olmo Toronto",
    description:
      "Olmo mallado de tono claro. Efecto logrado por la estrechez del canal y el juego óptico de sombras, potenciado por la linealidad de la textura Etna.",
    image: "/Materiales/Maderas/08R Olmo Toronto.jpg",
  },
];

export default function MaterialsCatalog() {
  return (
    <section className="bg-base-light">
      <div className="container-page py-14 space-y-10">
        <header className="max-w-4xl space-y-3">
          <div className="text-xs uppercase tracking-widest text-brand-600">
            Materiales
          </div>
          <h1 className="text-4xl md:text-5xl font-serif text-brand-800">
            Catálogo de maderas
          </h1>
          <p className="text-brand-600">
            Estas son las maderas y acabados con los que trabajamos. Cada una
            aporta textura, tono y carácter.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {woods.map((wood) => (
            <article
              key={wood.id}
              className="rounded-3xl overflow-hidden bg-white border border-base-dark/20 shadow-sm hover:shadow-md transition"
            >
              <img
                src={wood.image}
                alt={wood.name}
                className="h-64 w-full object-cover"
              />
              <div className="p-6 space-y-3">
                <h3 className="text-xl font-serif text-brand-800">
                  {wood.name}
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {wood.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
