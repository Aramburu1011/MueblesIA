// components/InspiracionForm.tsx
import React, { useState } from "react";

// Definición de los tipos de madera disponibles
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

  // Manejo de cambios en inputs de texto y select
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value === "" ? null : value,
    }));
  };

  // Manejo de la carga de la imagen (Inspiración)
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target?.files?.[0];
    if (file) {
      setFormData((prevData) => ({
        ...prevData,
        archivos: [{ file }],
      }));
      console.log("📸 Imagen seleccionada:", file.name);
    } else {
      console.warn("⚠️ No se seleccionó ningún archivo.");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validación mínima antes de enviar
    if (!formData.archivos[0].file) {
        alert("Por favor, selecciona una imagen de inspiración.");
        return;
    }
    if (!formData.madera) {
        alert("Por favor, selecciona un acabado de madera.");
        return;
    }

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-base-dark/30 shadow-sm space-y-5">
      <h2 className="text-xl font-serif text-brand-800 mb-4">Detalles del Proyecto</h2>
      
      {/* Selección del tipo de mueble */}
      <div>
        <label htmlFor="tipoMueble" className="block text-sm font-medium text-brand-800 mb-1">
          Tipo de Mueble
        </label>
        <select
          id="tipoMueble"
          name="tipoMueble"
          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
          value={formData.tipoMueble}
          onChange={handleChange}
          required
        >
          <option value="">Selecciona un tipo de mueble</option>
          <option value="Armario/Vitrina">Armario/Vitrina</option>
          <option value="Armario TV">Armario TV</option>
          <option value="Zapatero">Zapatero</option>
          <option value="Otro">Otro</option>
        </select>
      </div>

      {/* Grid de Medidas */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-brand-800 mb-1">Alto (cm)</label>
          <input
            type="number"
            name="alto"
            value={formData.alto ?? ""}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded-lg"
            placeholder="Ej: 200"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-800 mb-1">Largo (cm)</label>
          <input
            type="number"
            name="largo"
            value={formData.largo ?? ""}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded-lg"
            placeholder="Ej: 150"
          />
        </div>
      </div>

      {/* Selección del tipo de madera */}
      <div>
        <label htmlFor="madera" className="block text-sm font-medium text-brand-800 mb-1">
          Acabado de Madera deseado
        </label>
        <select
          name="madera"
          id="madera"
          value={formData.madera ?? ""}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
          required
        >
          <option value="">Selecciona un acabado</option>
          {WOODS.map((wood) => (
            <option key={wood.value} value={wood.value}>
              {wood.label}
            </option>
          ))}
        </select>
      </div>

      {/* Input de Archivo */}
      <div className="pt-2">
        <label className="block text-sm font-medium text-brand-800 mb-2">
          Imagen de Inspiración (Foto del mueble actual o idea)
        </label>
        <div className="relative border-2 border-dashed border-gray-300 rounded-xl p-4 hover:bg-gray-50 transition-colors">
            <input
              type="file"
              id="archivos"
              name="archivos"
              accept="image/*"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <div className="text-center">
                <p className="text-sm text-gray-600">
                    {formData.archivos[0].file ? 
                        `✅ Seleccionado: ${formData.archivos[0].file.name}` : 
                        "Haz clic para subir o arrastra una imagen"}
                </p>
                <p className="text-xs text-gray-400 mt-1">PNG, JPG hasta 10MB</p>
            </div>
        </div>
      </div>

      {/* Botón de Envío */}
      <button
        type="submit"
        disabled={sending}
        className={`w-full py-3 px-4 rounded-xl font-semibold transition-all shadow-md ${
          sending 
            ? "bg-gray-400 cursor-not-allowed" 
            : "bg-brand-600 hover:bg-brand-700 text-white active:scale-[0.98]"
        }`}
      >
        {sending ? (
            <span className="flex items-center justify-center gap-2">
                <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
                Procesando diseño...
            </span>
        ) : "Generar Propuesta Personalizada"}
      </button>

      {successMsg && (
        <div className="p-3 bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg text-center">
            {successMsg}
        </div>
      )}
    </form>
  );
}