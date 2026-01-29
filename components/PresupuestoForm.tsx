"use client";

import { useState } from "react";
import UploaderUI, { UiFile } from "@/components/UploaderUI";

export type PresupuestoData = {
  nombre: string;
  email: string;
  telefono?: string;
  estancia?: string;
  anchoCm?: string;
  altoCm?: string;
  fondoCm?: string;
  material?: string;
  iluminacion?: "si" | "no";
  presupuestoMax?: string;
  mensaje?: string;
  archivos: UiFile[];
};

function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

const MAX_FILES = 6;
const MAX_SIZE_MB = 10;
const ACCEPTED = /^(image\/.*|application\/pdf)$/i;

export default function PresupuestoForm({
  onSubmit,
  sending = false,
  successMsg,
}: {
  onSubmit: (data: PresupuestoData) => Promise<void> | void;
  sending?: boolean;
  successMsg?: string | null;
}) {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [estancia, setEstancia] = useState("");
  const [anchoCm, setAnchoCm] = useState("");
  const [altoCm, setAltoCm] = useState("");
  const [fondoCm, setFondoCm] = useState("");
  const [material, setMaterial] = useState("");
  const [iluminacion, setIluminacion] = useState<"si" | "no">("si");
  const [presupuestoMax, setPresupuestoMax] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [archivos, setArchivos] = useState<UiFile[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);

  const removeAt = (i: number) =>
    setArchivos((prev) => prev.filter((_, idx) => idx !== i));

  function handlePick(picked: File[]) {
    setError(null);
    const current = [...archivos];
    for (const f of picked) {
      if (!ACCEPTED.test(f.type)) {
        setError("Solo se permiten imágenes o PDF.");
        continue;
      }
      if (f.size > MAX_SIZE_MB * 1024 * 1024) {
        setError(`El archivo "${f.name}" supera ${MAX_SIZE_MB} MB.`);
        continue;
      }
      if (current.length >= MAX_FILES) {
        setError(`Máximo ${MAX_FILES} archivos.`);
        break;
      }
      current.push({ name: f.name, file: f });
    }
    setArchivos(current);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setOk(null);

    if (!nombre.trim()) {
      setError("Por favor, indica tu nombre.");
      return;
    }
    if (!isValidEmail(email)) {
      setError("Introduce un email válido.");
      return;
    }
    if (!anchoCm.trim() && !altoCm.trim() && !fondoCm.trim()) {
      setError("Indica al menos una medida (ancho, alto o fondo).");
      return;
    }

    await onSubmit({
      nombre,
      email,
      telefono,
      estancia,
      anchoCm,
      altoCm,
      fondoCm,
      material,
      iluminacion,
      presupuestoMax,
      mensaje,
      archivos,
    });

    setOk("Hemos recibido tu solicitud. Te responderemos en 24-48h.");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-5 card bg-white border border-base-dark/30 rounded-2xl p-6"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-1">
          <span>Nombre*</span>
          <input
            className="border rounded-xl px-3 py-2"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Tu nombre"
            required
          />
        </label>

        <label className="grid gap-1">
          <span>Email*</span>
          <input
            type="email"
            className="border rounded-xl px-3 py-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tucorreo@ejemplo.com"
            required
          />
        </label>

        <label className="grid gap-1">
          <span>Teléfono</span>
          <input
            className="border rounded-xl px-3 py-2"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            placeholder="Opcional"
          />
        </label>

        <label className="grid gap-1">
          <span>Estancia</span>
          <input
            className="border rounded-xl px-3 py-2"
            value={estancia}
            onChange={(e) => setEstancia(e.target.value)}
            placeholder="Salón, dormitorio, pasillo…"
          />
        </label>
      </div>

      {/* Medidas */}
      <div className="grid gap-2">
        <span className="text-sm font-medium text-brand-800">
          Medidas del mueble (en cm)
        </span>
        <div className="grid md:grid-cols-3 gap-3">
          <label className="grid gap-1">
            <span>Ancho</span>
            <input
              className="border rounded-xl px-3 py-2"
              value={anchoCm}
              onChange={(e) => setAnchoCm(e.target.value)}
              placeholder="Ej. 180"
              inputMode="numeric"
            />
          </label>
          <label className="grid gap-1">
            <span>Alto</span>
            <input
              className="border rounded-xl px-3 py-2"
              value={altoCm}
              onChange={(e) => setAltoCm(e.target.value)}
              placeholder="Ej. 90"
              inputMode="numeric"
            />
          </label>
          <label className="grid gap-1">
            <span>Fondo</span>
            <input
              className="border rounded-xl px-3 py-2"
              value={fondoCm}
              onChange={(e) => setFondoCm(e.target.value)}
              placeholder="Ej. 35"
              inputMode="numeric"
            />
          </label>
        </div>
        <p className="text-xs text-gray-500">
          No hace falta que sean milimétricas, pero cuanto más exactas, mejor podremos ajustar el diseño y el precio.
        </p>
      </div>

      {/* Material + iluminación */}
      <div className="grid md:grid-cols-2 gap-4">
        <label className="grid gap-1">
          <span>Material preferido</span>
          <select
            className="border rounded-xl px-3 py-2 bg-white"
            value={material}
            onChange={(e) => setMaterial(e.target.value)}
          >
            <option value="">Sin preferencia</option>
            <option value="roble_claro">Roble claro</option>
            <option value="madera_miel">Madera miel</option>
            <option value="nogal_oscuro">Nogal oscuro</option>
            <option value="melamina_blanca">Melamina blanca</option>
          </select>
        </label>

        <label className="grid gap-1">
          <span>Iluminación</span>
          <select
            className="border rounded-xl px-3 py-2 bg-white"
            value={iluminacion}
            onChange={(e) =>
              setIluminacion(e.target.value === "no" ? "no" : "si")
            }
          >
            <option value="si">Sí, quiero iluminación integrada</option>
            <option value="no">Sin iluminación</option>
          </select>
        </label>
      </div>

      {/* Presupuesto + mensaje */}
      <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-4">
        <label className="grid gap-1">
          <span>Presupuesto orientativo (€)</span>
          <input
            className="border rounded-xl px-3 py-2"
            value={presupuestoMax}
            onChange={(e) => setPresupuestoMax(e.target.value)}
            placeholder="Ej. 600"
            inputMode="numeric"
          />
          <span className="text-xs text-gray-500">
            No es vinculante, pero nos orienta para proponerte soluciones realistas.
          </span>
        </label>

        <label className="grid gap-1">
          <span>Cuéntanos un poco más</span>
          <textarea
            rows={4}
            className="border rounded-xl px-3 py-2"
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            placeholder="Qué necesitas, qué te inspira, colores, estilo…"
          />
        </label>
      </div>

      {/* Archivos */}
      <div className="grid gap-2">
        <div className="flex items-center justify-between">
          <span>Archivos de inspiración</span>
          <span className="text-xs text-gray-500">
            {archivos.length}/{MAX_FILES} · máx. {MAX_SIZE_MB}MB c/u
          </span>
        </div>
        <UploaderUI
          files={archivos}
          onPick={handlePick}
          onRemove={removeAt}
          accept="image/*,application/pdf"
          multiple={true}
        />
        <p className="text-xs text-gray-500">
          Acepta imágenes y PDF. Puedes subir fotos de inspiración o planos con medidas.
        </p>
      </div>

      {/* Botón + mensajes */}
      <button
        type="submit"
        disabled={sending}
        className={`btn-primary justify-center ${
          sending ? "opacity-60 cursor-not-allowed" : ""
        }`}
      >
        {sending ? "Enviando…" : "Pedir presupuesto"}
      </button>

      {error && <p className="text-red-600 text-sm">{error}</p>}
      {(successMsg ?? ok) && (
        <p className="text-green-700 text-sm">{successMsg ?? ok}</p>
      )}
    </form>
  );
}
