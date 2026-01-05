// components/Testimonials.tsx
export default function Testimonials() {
  const data = [
    {
      name: "Marta G.",
      text: "Nos propusieron una vitrina a medida con luz integrada y ha quedado perfecta. Muy recomendables.",
    },
    {
      name: "Luis R.",
      text: "El mueble del salón encaja al milímetro. Trato cercano y materiales de calidad.",
    },
    {
      name: "Ana S.",
      text: "Les mandé mis referencias y en días tenía una propuesta preciosa. Cumplieron plazos.",
    },
  ];

  return (
    <section className="bg-base-light">
      <div className="container-page py-14">
        <h2 className="text-3xl font-serif text-brand-800 text-center mb-8">
          Opiniones de clientes
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {data.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl border shadow-sm p-6">
              <p className="text-brand-800">“{t.text}”</p>
              <div className="mt-4 text-sm text-gray-500">— {t.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
