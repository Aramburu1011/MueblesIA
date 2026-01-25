import React, { useState } from "react";

// Definición de los tipos de madera (como lo mostraste en la imagen)
const WOODS = [
  { label: "Nogal Canaletto", value: "03C Nogal Canaletto" },
  { label: "Cambrian Oak", value: "03R Cambrian Oak" },
  { label: "Olmo Volga", value: "04R Olmo Volga" },
  { label: "Olmo Ontario", value: "07R Olmo Ontario" },
  { label: "Roble Bello", value: "008 Roble Bello" },
  { label: "Olmo Toronto", value: "08R Olmo Toronto" },
];

export interface InspiracionData {
  tipoMueble: string;
  alto: string | null;
  largo: string | null;
  ancho: string | null;
  profundidad: string | null;
  madera: string | null;
  archivos: { file: File | null }[];
}

interface InspiracionFormProps {
  onSubmit: (data: InspiracionData) => void;
  sending: boolean;
  successMsg: string | null;
}

export default function InspiracionForm({
  onSubmit,
  sending,
  successMsg,
}: InspiracionFormProps) {
  const [formData, setFormData] = useState<InspiracionData>({
    tipoMueble: "",
    alto: null,
    largo: null,
    ancho: null,
    profundidad: null,
    madera: null,
    archivos: [{ file: null }],
  });

  // Función para manejar los cambios en el formulario
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Función para manejar la carga de archivos (imagen de inspiración)
 const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target?.files?.[0];
  if (file) {
    setFormData((prevData) => ({
      ...prevData,
      archivos: [{ file }],
    }));
    console.log("📸 Imagen subida:", file.name);
  } else {
    console.warn("⚠️ No se seleccionó archivo.");
  }
};

  // Función para manejar el envío del formulario
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Selección del tipo de mueble */}
      <div>
        <label htmlFor="tipoMueble" className="block text-sm font-medium text-gray-700">
          Tipo de Mueble
        </label>
        <select
          id="tipoMueble"
          name="tipoMueble"
          className="mt-1 block w-full border-gray-300 rounded-md"
          value={formData.tipoMueble}
          onChange={handleChange}
        >
          <option value="">Selecciona un tipo de mueble</option>
          <option value="Armario/Vitrina">Armario/Vitrina</option>
          <option value="Armario TV">Armario TV</option>
          <option value="Zapatero">Zapatero</option>
          <option value="Otro">Otro</option>
        </select>
      </div>

      {/* Medidas del mueble */}
      <div>
        <label htmlFor="alto" className="block text-sm font-medium text-gray-700">
          Alto (cm)
        </label>
        <input
          type="number"
          id="alto"
          name="alto"
          value={formData.alto ?? ""}
          onChange={handleChange}
          className="mt-1 block w-full border-gray-300 rounded-md"
          placeholder="Alto en cm"
        />
      </div>

      <div>
        <label htmlFor="largo" className="block text-sm font-medium text-gray-700">
          Largo (cm)
        </label>
        <input
          type="number"
          id="largo"
          name="largo"
          value={formData.largo ?? ""}
          onChange={handleChange}
          className="mt-1 block w-full border-gray-300 rounded-md"
          placeholder="Largo en cm"
        />
      </div>

      <div>
        <label htmlFor="ancho" className="block text-sm font-medium text-gray-700">
          Ancho (cm)
        </label>
        <input
          type="number"
          id="ancho"
          name="ancho"
          value={formData.ancho ?? ""}
          onChange={handleChange}
          className="mt-1 block w-full border-gray-300 rounded-md"
          placeholder="Ancho en cm"
        />
      </div>

      <div>
        <label htmlFor="profundidad" className="block text-sm font-medium text-gray-700">
          Profundidad (cm)
        </label>
        <input
          type="number"
          id="profundidad"
          name="profundidad"
          value={formData.profundidad ?? ""}
          onChange={handleChange}
          className="mt-1 block w-full border-gray-300 rounded-md"
          placeholder="Profundidad en cm"
        />
      </div>

      {/* Selección del tipo de madera */}
      <div>
        <label htmlFor="madera" className="block text-sm font-medium text-gray-700">
          Tipo de Madera
        </label>
        <select
          name="madera"
          id="madera"
          value={formData.madera ?? ""}
          onChange={handleChange}
          className="mt-1 block w-full border-gray-300 rounded-md"
        >
          <option value="">Selecciona un tipo de madera</option>
          {WOODS.map((wood) => (
            <option key={wood.value} value={wood.value}>
              {wood.label}
            </option>
          ))}
        </select>
      </div>

      {/* Archivos de Inspiración */}
      <div>
        <label htmlFor="archivos" className="block text-sm font-medium text-gray-700">
          Subir Imagen de Inspiración
        </label>
        <input
          type="file"
          id="archivos"
          name="archivos"
          accept="image/*"
          onChange={handleFileChange}
          className="mt-1 block w-full border-gray-300 rounded-md"
        />
      </div>

      {/* Botón de envío */}
      <button
        type="submit"
        disabled={sending}
        className="mt-6 w-full py-2 px-4 bg-blue-600 text-white rounded-md"
      >
        {sending ? "Generando..." : "Generar Propuesta"}
      </button>

      {/* Mensaje de éxito */}
      {successMsg && <p className="mt-4 text-green-600">{successMsg}</p>}
    </form>
  );
}
