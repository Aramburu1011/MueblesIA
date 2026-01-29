import Link from "next/link";

export default function CTA() {
  return (
    <section className="card p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <h3 className="text-xl font-semibold">Listo para empezar?</h3>
        <p className="text-brand-700">Cuentanos tu idea y te preparamos un presupuesto rapido.</p>
      </div>
      <Link href="/contacto" className="btn-primary">Solicitar presupuesto</Link>
    </section>
  );
}
