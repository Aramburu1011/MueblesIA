// components/Equipo.tsx
type Member = {
  name: string;
  role: string;
  img?: string; // opcional: ruta en /public (p.ej. "/equipo/ana.jpg")
};

const TEAM: Member[] = [
  { name: "Ana Aramburu",    role: "Co-Fundadora",      img: "/equipo/ana.jpg" },
  { name: "Reyes Rey",       role: "Co-Fundadora",      img: "/equipo/reyes.jpg" },
  { name: "Alberto Aramburu",role: "Desarrollador Senior", img: "/equipo/alberto.jpg" },
];

function Avatar({ name, img }: { name: string; img?: string }) {
  if (img) {
    return (
      <div className="w-20 h-20 rounded-full overflow-hidden border border-base-dark shadow-sm">
        <img src={img} alt={name} className="w-full h-full object-cover" />
      </div>
    );
  }
  // Fallback con iniciales si no hay imagen
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0]?.toUpperCase())
    .join("");
  return (
    <div className="w-20 h-20 rounded-full bg-brand-200 text-brand-800 flex items-center justify-center border border-base-dark shadow-sm">
      <span className="font-semibold">{initials}</span>
    </div>
  );
}

export default function Equipo() {
  return (
    <section className="bg-base-light">
      <div className="container-page py-14">
        <div className="text-center mb-8">
          <div className="text-xs uppercase tracking-widest text-brand-600">Nuestro equipo</div>
          <h2 className="text-3xl md:text-4xl font-serif text-brand-800">Personas detrás de Larán</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {TEAM.map(m => (
            <div
              key={m.name}
              className="bg-white rounded-2xl border border-base-dark shadow-sm p-6 flex flex-col items-center text-center"
            >
              <Avatar name={m.name} img={m.img} />
              <div className="mt-4 font-medium text-brand-800">{m.name}</div>
              <div className="text-sm text-gray-600">{m.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
