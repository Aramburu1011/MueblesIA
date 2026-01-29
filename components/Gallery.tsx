const images = [
  "/furniture-1.jpg",
  "/furniture-2.jpg",
  "/furniture-3.jpg",
  "/furniture-4.jpg",
  "/furniture-5.jpg",
  "/furniture-6.jpg",
];

export default function Gallery() {
  return (
    <section className="grid gap-6">
      <h2 className="text-2xl font-semibold">Inspiracion</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((src) => (
          <div key={src} className="card overflow-hidden">
            <img src={src} alt="Proyecto Laran" className="w-full h-56 object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
