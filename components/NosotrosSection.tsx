// components/NosotrosSection.tsx
export default function NosotrosSection() {
  return (
    <section className="bg-base-light">
      <div className="container-page py-16 grid lg:grid-cols-2 gap-10 items-start">
        {/* Texto */}
        <div className="space-y-6">
          <div className="text-xs uppercase tracking-widest text-brand-600">
            Quiénes somos
          </div>
          <h2 className="mt-2 text-4xl font-serif text-brand-800">
            Diseño honesto, madera y oficio
          </h2>
          <p className="text-brand-600">
            En Larán creemos en los muebles que cuentan historias: materiales nobles,
            acabados cuidados y medidas que encajan con tu casa de verdad. Diseñamos y
            fabricamos en cercanía, con proveedores locales y procesos que priorizan
            la durabilidad.
          </p>

          {/* Lista de valores */}
          <ul className="grid gap-3">
            <li className="flex gap-3">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-600" />
              <div>
                <div className="font-medium text-brand-800">
                  Artesanía contemporánea
                </div>
                <div className="text-sm text-gray-500">
                  Técnicas actuales con el cariño del trabajo manual.
                </div>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-600" />
              <div>
                <div className="font-medium text-brand-800">
                  Materiales responsables
                </div>
                <div className="text-sm text-gray-500">
                  Maderas seleccionadas y proveedores de proximidad.
                </div>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-600" />
              <div>
                <div className="font-medium text-brand-800">A medida de verdad</div>
                <div className="text-sm text-gray-500">
                  Tomamos medidas, proponemos soluciones y montamos si lo necesitas.
                </div>
              </div>
            </li>
          </ul>

          {/* Métricas de confianza */}
          <div className="grid grid-cols-3 gap-4 pt-4">
            <div>
              <div className="text-3xl font-serif text-brand-800">+120</div>
              <div className="text-xs text-gray-500">proyectos entregados</div>
            </div>
            <div>
              <div className="text-3xl font-serif text-brand-800">4,9/5</div>
              <div className="text-xs text-gray-500">valoración clientes</div>
            </div>
            <div>
              <div className="text-3xl font-serif text-brand-800">100%</div>
              <div className="text-xs text-gray-500">madera certificada</div>
            </div>
          </div>
        </div>

        {/* Collage / imágenes */}
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-1 row-span-2 rounded-2xl overflow-hidden border border-base-dark shadow">
            <img
              src="/mueble_tv_oscuro.png"
              alt="Taller Larán"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-2xl overflow-hidden border border-base-dark shadow">
            <img
              src="/Madera_miel.jpg"
              alt="Detalle madera"
              className="w-full h-48 object-cover"
            />
          </div>
          <div className="rounded-2xl overflow-hidden border border-base-dark shadow">
            <img
              src="/roble_claro.jpg"
              alt="Acabado roble claro"
              className="w-full h-48 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
