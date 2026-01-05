// components/ProductCard.tsx
export default function ProductCard({
  title, subtitle, price, image,
}: { title: string; subtitle: string; price: number; image: string }) {
  return (
    <div className="bg-white rounded-2xl border shadow-sm overflow-hidden flex flex-col">
      <div className="relative">
        <img src={image} alt={title} className="w-full h-56 object-cover" />
        <div className="absolute top-3 right-3 bg-white rounded-full px-3 py-1 text-sm font-semibold shadow">
          €{price}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-semibold text-brand-800">{title}</h3>
        <p className="text-sm text-gray-500">{subtitle}</p>
        <div className="mt-4">
          <button className="rounded-full bg-brand-800 text-white px-4 py-2 text-sm hover:bg-brand-600 transition">
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
}
