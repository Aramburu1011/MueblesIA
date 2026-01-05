import ProductCard from "@/components/ProductCard";

interface Product {
  id: number;
  name: string;
  price: number;
  subtitle: string; // Cambié de 'description' a 'subtitle'
  image: string;
}

const items: Product[] = [
  {
    id: 1,
    name: "Valle de Aran",
    price: 200,
    subtitle: "Madera Chocolate, iluminación cálida", // Cambié 'description' por 'subtitle'
    image: "/mueble_tv_oscuro.png"
  },
  {
    id: 2,
    name: "Rebollarruku",
    price: 100,
    subtitle: "Madera Avellana, iluminación cálida", // Cambié 'description' por 'subtitle'
    image: "/vitrina_madera_clara.png"
  },
  {
    id: 3,
    name: "Laredo",
    price: 220,
    subtitle: "Madera Nórdica, luz clara", // Cambié 'description' por 'subtitle'
    image: "/zapatero_blanco.png"
  },
  {
    id: 4,
    name: "Meniar V",
    price: 160,
    subtitle: "Roble claro con vitrina integrada e iluminación cálida", // Cambié 'description' por 'subtitle'
    image: "/mueble_tv_vitrina_s.png"
  },
  {
    id: 5,
    name: "Zapatero Blanco S",
    price: 120,
    subtitle: "Melamina blanca, diseño compacto y minimalista", // Cambié 'description' por 'subtitle'
    image: "/Zapatero_pequeño_blanco.png"
  }
];

export default function Favoritos() {
  return (
    <section className="bg-base-light">
      <div className="container-page py-14">
        <div className="text-center mb-8">
          <div className="text-sm text-gray-500">Most Popular</div>
          <h2 className="text-3xl md:text-4xl font-serif text-brand-800">Nuestros Favoritos</h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {/* Añadimos la propiedad 'key' */}
          {items.map((it) => (
            <ProductCard key={it.id} title={it.name} subtitle={it.subtitle} price={it.price} image={it.image} />
          ))}
        </div>
      </div>
    </section>
  );
}
