import { CheckCircle, Package, Ruler, Sparkles } from "lucide-react";

const items = [
  { icon: Ruler, title: "A medida", desc: "Disenho exacto a tus espacios y necesidades." },
  { icon: Package, title: "Entrega agil", desc: "Fabricacion y montaje coordinados para que no te preocupes." },
  { icon: Sparkles, title: "Acabados cuidados", desc: "Materiales y remates de calidad que se notan." },
  { icon: CheckCircle, title: "Proceso claro", desc: "De la idea a tu casa con seguimiento transparente." },
];

export default function Features() {
  return (
    <section className="grid gap-6">
      <h2 className="text-2xl font-semibold">Por que Laran</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="card p-5">
            <Icon className="mb-3" />
            <h3 className="font-semibold">{title}</h3>
            <p className="text-sm text-brand-700">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
