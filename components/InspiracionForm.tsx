"use client";

import { useState } from "react";
import UploaderUI, { UiFile } from "@/components/UploaderUI";

export type InspiracionData = {
  nombre: string;
  email: string;
  telefono?: string;

  tipoMueble: "armario_vitrina" | "armario_tv" | "zapatero" | "otro";

  altoCm?: string;
  largoCm?: string;
  anchoCm?: string;
  profundidadCm?: string;

  patas?: string;
  tiradores?: string;
  madera?: string;

  presupuestoMax?: string;
  mensaje?: string;
  archivos: UiFile[];
};

const MAX_FILES = 6;
const MAX_SIZE_MB = 10;
const ACCEPTED = /^(image\/.*|application\/pdf)$/i;

function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

// Convierte "sin preferencia" / "" a null para que el backend no meta ruido en el prompt
function prefOrNull(v: string) {
  const s = (v ?? "").trim();
  if (!s) return null;
  if (s.toLowerCase().includes("sin preferencia")) return null;
  return s;
}

export default function InspiracionForm({
  onSubmit,
  initial = {},
  sending = false,
  successMsg,
}: {
  onSubmit: (data: InspiracionData) => Promise<void> | void;
  initial?: Partial<InspiracionData>;
  sending?: boolean;
  successMsg?: string | null;
}) {
  const [nombre, setNombre] = useState(initial.nombre || "");
  const [email, setEmail] = useState(initial.email || "");
  const [telefono, setTel] = useState(initial.telefono || "");

  const [tipoMueble, setTipoMueble] = useState<InspiracionData["tipoMueble"]>(
    initial.tipoMueble || "armario_tv"
  );

  const [altoCm, setAltoCm] = useState(initial.altoCm || "");
  const [largoCm, setLargoCm] = useState(initial.largoCm || "");
  const [anchoCm, setAnchoCm] = useState(initial.anchoCm || "");
  const [profundidadCm, setProfundidadCm] = useState(
    initial.profundidadCm || ""
  );

  const [patas, setPatas] = useState(initial.patas || "");
  const [tiradores, setTiradores] = useState(initial.tiradores || "");
  const [madera, setMadera] = useState(initial.madera || "");

  const [presupuestoMax, setPresupuestoMax] = useState(
    initial.presupuestoMax || ""
  );
  const [mensaje, setMsj] = useState(initial.mensaje || "");

  const [archivos, setArchivos] = useState<UiFile[]>(initial.archivos || []);
  const [ok, setOk] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // NUEVO: generación IA
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);

  const removeAt = (i: number) =>
    setArchivos((prev) => prev.filter((_, idx) => idx !== i));

  function handlePick(picked: File[]) {
    setError(null);

    // ✅ FIX: aquí estaba mal en tu código original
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
    setOk(null);
    setError(null);
    setGeneratedUrl(null);

    if (!nombre.trim()) {
      setError("Por favor, indica tu nombre.");
      return;
    }
    if (!isValidEmail(email)) {
      setError("Introduce un email válido.");
      return;
    }

    // 1) Generación IA (MVP): buscamos la primera imagen (no PDF)
    const firstImage = archivos.find(
      (a) => a.file && a.file.type?.startsWith("image/")
    )?.file;

    if (!firstImage) {
      setError("Sube al menos una imagen (no solo PDF) para generar la propuesta.");
      return;
    }

    setGenerating(true);
    try {
      const payloadForAI = {
        furnitureType: tipoMueble,
        dimensionsCm: {
          alto: altoCm ? Number(altoCm) : null,
          largo: largoCm ? Number(largoCm) : null,
          ancho: anchoCm ? Number(anchoCm) : null,
          profundidad: profundidadCm ? Number(profundidadCm) : null,
        },
        finishes: {
          woodType: prefOrNull(madera),
          handles: prefOrNull(tiradores),
          legs: prefOrNull(patas),
        },
        style: "mvp_v1",
      };

      const fd = new FormData();
      fd.append("file", firstImage);
      fd.append("data", JSON.stringify(payloadForAI));

      const res = await fetch("/api/generate", {
        method: "POST",
        body: fd,
      });

      // ojo: si el backend fallase y devolviera HTML, esto podría romper.
      // tu route normalmente devuelve JSON, así que está ok.
      const json = await res.json();

      if (!res.ok) {
        console.log("Generate error details:", json);
        setError(json?.error || "Error generando la imagen.");
        return;
      }

      if (!json?.imageUrl) {
        setError("La API respondió pero no devolvió imageUrl.");
        return;
      }

      setGeneratedUrl(json.imageUrl);
    } catch (err: any) {
      console.error(err);
      setError(err?.message ?? "Error inesperado generando la imagen.");
      return;
    } finally {
      setGenerating(false);
    }

    // 2) Tu flujo actual: enviar solicitud/presupuesto (como antes)
    await onSubmit({
      nombre,
      email,
      telefono,
      tipoMueble,
      altoCm,
      largoCm,
      anchoCm,
      profundidadCm,
      patas,
      tiradores,
      madera,
      presupuestoMax,
      mensaje,
      archivos,
    });

    setOk("¡Solicitud enviada! Te contactaremos con una propuesta.");
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 card p-6">
      {/* 1) SUBIR INSPIRACIÓN */}
      <div className="rounded-2xl border-2 border-dashed border-brand-400 bg-brand-50 p-6 space-y-3">
        <h3 className="text-lg font-serif text-brand-800">Sube tu inspiración</h3>
        <p className="text-sm text-brand-600">
          Fotos del mueble, del espacio, bocetos o PDF con medidas.
        </p>

        <UploaderUI
          files={archivos}
          onPick={handlePick}
          onRemove={removeAt}
          accept="image/*,application/pdf"
          multiple
        />

        <div className="flex justify-between text-xs text-gray-500">
          <span>
            {archivos.length}/{MAX_FILES} archivos · máx. {MAX_SIZE_MB}MB
          </span>
          <span>Imágenes o PDF</span>
        </div>
      </div>

      {/* 2) TIPO DE MUEBLE */}
      <div className="bg-white rounded-2xl border border-base-dark/30 shadow-sm p-6 space-y-2">
        <h3 className="text-lg font-serif text-brand-800">Tipo de mueble</h3>
        <select
          className="border rounded-xl px-3 py-2 bg-white w-full"
          value={tipoMueble}
          onChange={(e) =>
            setTipoMueble(e.target.value as InspiracionData["tipoMueble"])
          }
        >
          <option value="armario_vitrina">Armario / Vitrina</option>
          <option value="armario_tv">Armario TV</option>
          <option value="zapatero">Zapatero</option>
          <option value="otro">Otro</option>
        </select>
      </div>

      {/* 3) MEDIDAS */}
      <div className="bg-white rounded-2xl border border-base-dark/30 shadow-sm p-6 space-y-3">
        <h3 className="text-lg font-serif text-brand-800">Medidas (cm)</h3>
        <div className="grid md:grid-cols-4 gap-4">
          <input
            className="border rounded-xl px-3 py-2"
            placeholder="Alto"
            value={altoCm}
            onChange={(e) => setAltoCm(e.target.value)}
          />
          <input
            className="border rounded-xl px-3 py-2"
            placeholder="Largo"
            value={largoCm}
            onChange={(e) => setLargoCm(e.target.value)}
          />
          <input
            className="border rounded-xl px-3 py-2"
            placeholder="Ancho"
            value={anchoCm}
            onChange={(e) => setAnchoCm(e.target.value)}
          />
          <input
            className="border rounded-xl px-3 py-2"
            placeholder="Profundidad"
            value={profundidadCm}
            onChange={(e) => setProfundidadCm(e.target.value)}
          />
        </div>
      </div>

      {/* 4) ACABADOS */}
      <div className="bg-white rounded-2xl border border-base-dark/30 shadow-sm p-6 space-y-4">
        <h3 className="text-lg font-serif text-brand-800">Acabados</h3>

        <div className="grid md:grid-cols-3 gap-4">
          <select
            className="border rounded-xl px-3 py-2"
            value={patas}
            onChange={(e) => setPatas(e.target.value)}
          >
            <option value="">Patas: sin preferencia</option>
            <option value="metal_negras">Metal negras</option>
            <option value="metal_blancas">Metal blancas</option>
            <option value="madera">Madera</option>
            <option value="sin_patas">Sin patas</option>
          </select>

          <select
            className="border rounded-xl px-3 py-2"
            value={tiradores}
            onChange={(e) => setTiradores(e.target.value)}
          >
            <option value="">Tiradores: sin preferencia</option>
            <option value="u_negro">U negro</option>
            <option value="u_dorado">U dorado</option>
            <option value="push">Push</option>
            <option value="mecanizado_madera">Mecanizado en madera</option>
          </select>

          <select
            className="border rounded-xl px-3 py-2"
            value={madera}
            onChange={(e) => setMadera(e.target.value)}
          >
            <option value="">Madera: sin preferencia</option>
            <option value="roble_claro">Roble claro</option>
            <option value="madera_miel">Madera miel</option>
            <option value="nogal_oscuro">Nogal oscuro</option>
            <option value="melamina_blanca">Melamina blanca</option>
          </select>
        </div>
      </div>

      {/* 5) CONTACTO */}
      <input
        className="border rounded-xl px-3 py-2"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
      />
      <input
        className="border rounded-xl px-3 py-2"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        className="border rounded-xl px-3 py-2"
        placeholder="Teléfono (opcional)"
        value={telefono}
        onChange={(e) => setTel(e.target.value)}
      />

      <textarea
        rows={4}
        className="border rounded-xl px-3 py-2"
        placeholder="Detalles adicionales"
        value={mensaje}
        onChange={(e) => setMsj(e.target.value)}
      />

      <button
        type="submit"
        disabled={sending || generating}
        className="btn-primary justify-center"
      >
        {generating ? "Generando imagen…" : sending ? "Enviando…" : "Pedir presupuesto"}
      </button>

      {error && <p className="text-red-600 text-sm">{error}</p>}
      {(successMsg ?? ok) && <p className="text-green-700">{successMsg ?? ok}</p>}

      {/* RESULTADO IA */}
      {generatedUrl && (
        <div className="bg-white rounded-2xl border border-base-dark/30 shadow-sm p-4">
          <p className="text-sm text-brand-600 mb-3">Propuesta generada (MVP):</p>
          <img
            src={generatedUrl}
            alt="Propuesta generada"
            className="w-full max-w-2xl rounded-xl border"
          />
        </div>
      )}
    </form>
  );
}
