// app/materiales/page.tsx
import Materials from "@/components/Materials";

export default function MaterialesPage() {
  return (
    <section className="bg-base-light min-h-screen">
      <div className="container-page py-12 space-y-10">
        <header className="space-y-4 max-w-4xl">
          <div className="text-xs uppercase tracking-widest text-brand-600">
            Materiales
          </div>
          <h1 className="text-4xl md:text-5xl font-serif text-brand-800">
            Maderas y acabados para tu mueble a medida
          </h1>
          <p className="text-brand-600">
            Elige el tono que mejor encaja con tu hogar. Si no estás seguro,
            sube una foto del espacio en Inspiración y te recomendamos la mejor
            opción.
          </p>
        </header>

        <Materials />
      </div>
    </section>
  );
}
