"use client";

import { useMemo, useState } from "react";

type FurnitureType = "armario_vitrina" | "armario_tv" | "zapatero" | "otro";
type WoodType = "sin_preferencia" | "roble_claro" | "madera_miel" | "nogal_oscuro" | "melamina_blanca";
type HandleType = "sin_preferencia" | "u_negro" | "u_dorado" | "push" | "mecanizado_en_madera";
type LegType = "sin_preferencia" | "metal_negras" | "metal_blancas" | "madera" | "sin_patas";

export default function InspiracionForm() {
  const [file, setFile] = useState<File | null>(null);

  const [furnitureType, setFurnitureType] = useState<FurnitureType>("armario_tv");

  const [alto, setAlto] = useState<string>("");
  const [largo, setLargo] = useState<string>("");
  const [ancho, setAncho] = useState<string>("");
  const [profundidad, setProfundidad] = useState<string>("");

  const [woodType, setWoodType] = useState<WoodType>("sin_preferencia");
  const [handles, setHandles] = useState<HandleType>("sin_preferencia");
  const [legs, setLegs] = useState<LegType>("sin_preferencia");

  const [userPrompt, setUserPrompt] = useState<string>("");
  const [similarity, setSimilarity] = useState<number>(0.75); // 0..1

  const [loading, setLoading] = useState(false);
  const [resultUrl, setResultUrl] = useState<string>("");
  const [error, setError] = useState<string>("");

  const canSubmit = useMemo(() => !!file && !loading, [file, loading]);

  async function onGenerate() {
    if (!file) return;

    setLoading(true);
    setError("");
    setResultUrl("");

    try {
      const fd = new FormData();
      fd.append("file", file);

      const data = {
        furnitureType,
        dimensionsCm: {
          alto: alto ? Number(alto) : null,
          largo: largo ? Number(largo) : null,
          ancho: ancho ? Number(ancho) : null,
          profundidad: profundidad ? Number(profundidad) : null,
        },
        finishes: { woodType, handles, legs },
        style: "mvp_v1",
        userPrompt: userPrompt.trim(),
        similarity, // 0..1
      };

      fd.append("data", JSON.stringify(data));

      const res = await fetch("/api/generate", { method: "POST", body: fd });
      const json = await res.json();

      if (!res.ok || !json?.imageUrl) {
        throw new Error(json?.error || "No se pudo generar la imagen");
      }

      setResultUrl(json.imageUrl);
    } catch (e: any) {
      setError(e?.message || "Error desconocido");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Upload */}
      <div className="rounded-2xl border border-base-dark bg-white p-6">
        <div className="text-lg font-serif text-brand-800">Sube tu inspiración</div>
        <p className="text-sm text-gray-500 mt-1">Imagen del mueble o del espacio (png/jpg/webp).</p>

        <div className="mt-4">
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="block w-full text-sm"
          />
          {file && (
            <div className="mt-2 text-sm text-gray-600">
              Archivo: <span className="font-medium">{file.name}</span>
            </div>
          )}
        </div>
      </div>

      {/* Tipo de mueble */}
      <div className="rounded-2xl border border-base-dark bg-white p-6">
        <div className="text-lg font-serif text-brand-800">Tipo de mueble</div>
        <p className="text-sm text-gray-500 mt-1">Esto ayuda a que el prompt sea más preciso.</p>

        <select
          className="mt-3 w-full rounded-xl border px-3 py-2"
          value={furnitureType}
          onChange={(e) => setFurnitureType(e.target.value as FurnitureType)}
        >
          <option value="armario_vitrina">Armario / Vitrina</option>
          <option value="armario_tv">Armario TV</option>
          <option value="zapatero">Zapatero</option>
          <option value="otro">Otro</option>
        </select>
      </div>

      {/* Medidas */}
      <div className="rounded-2xl border border-base-dark bg-white p-6">
        <div className="text-lg font-serif text-brand-800">Medidas (cm)</div>
        <p className="text-sm text-gray-500 mt-1">Aproximadas. Si no sabes alguna, déjala en blanco.</p>

        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
          <input className="rounded-xl border px-3 py-2" placeholder="Alto" value={alto} onChange={(e) => setAlto(e.target.value)} />
          <input className="rounded-xl border px-3 py-2" placeholder="Largo" value={largo} onChange={(e) => setLargo(e.target.value)} />
          <input className="rounded-xl border px-3 py-2" placeholder="Ancho" value={ancho} onChange={(e) => setAncho(e.target.value)} />
          <input className="rounded-xl border px-3 py-2" placeholder="Profundidad" value={profundidad} onChange={(e) => setProfundidad(e.target.value)} />
        </div>
      </div>

      {/* Acabados */}
      <div className="rounded-2xl border border-base-dark bg-white p-6">
        <div className="text-lg font-serif text-brand-800">Acabados</div>

        <div className="mt-4 grid md:grid-cols-3 gap-3">
          <div>
            <div className="text-sm text-gray-600 mb-1">Tipo de madera</div>
            <select className="w-full rounded-xl border px-3 py-2" value={woodType} onChange={(e) => setWoodType(e.target.value as WoodType)}>
              <option value="sin_preferencia">Sin preferencia</option>
              <option value="roble_claro">Roble claro</option>
              <option value="madera_miel">Madera miel</option>
              <option value="nogal_oscuro">Nogal oscuro</option>
              <option value="melamina_blanca">Melamina blanca</option>
            </select>
          </div>

          <div>
            <div className="text-sm text-gray-600 mb-1">Tiradores</div>
            <select className="w-full rounded-xl border px-3 py-2" value={handles} onChange={(e) => setHandles(e.target.value as HandleType)}>
              <option value="sin_preferencia">Sin preferencia</option>
              <option value="u_negro">U negro</option>
              <option value="u_dorado">U dorado</option>
              <option value="push">Push (sin tirador)</option>
              <option value="mecanizado_en_madera">Mecanizado en madera</option>
            </select>
          </div>

          <div>
            <div className="text-sm text-gray-600 mb-1">Patas</div>
            <select className="w-full rounded-xl border px-3 py-2" value={legs} onChange={(e) => setLegs(e.target.value as LegType)}>
              <option value="sin_preferencia">Sin preferencia</option>
              <option value="metal_negras">Metal negras</option>
              <option value="metal_blancas">Metal blancas</option>
              <option value="madera">Madera</option>
              <option value="sin_patas">Sin patas (apoyado al suelo)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Texto libre + parecido */}
      <div className="rounded-2xl border border-base-dark bg-white p-6">
        <div className="text-lg font-serif text-brand-800">Describe tu mueble perfecto</div>
        <p className="text-sm text-gray-500 mt-1">
          Esto tiene prioridad (la IA debe seguirlo). Ej: “negro mate, patas de madera, sin tiradores, iluminación cálida inferior…”
        </p>

        <textarea
          className="mt-3 w-full min-h-[110px] rounded-xl border px-3 py-2"
          value={userPrompt}
          onChange={(e) => setUserPrompt(e.target.value)}
          placeholder="Escribe aquí tu descripción..."
        />

        <div className="mt-5">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700 font-medium">Parecido a tu foto</div>
            <div className="text-sm text-gray-500">{Math.round(similarity * 100)}%</div>
          </div>
          <input
            className="mt-2 w-full"
            type="range"
            min={0}
            max={100}
            value={Math.round(similarity * 100)}
            onChange={(e) => setSimilarity(Number(e.target.value) / 100)}
          />
          <p className="mt-2 text-xs text-gray-500">
            100% = respeta mucho la forma de la foto. 0% = más libertad para rediseñar.
          </p>
        </div>
      </div>

      {/* Botón */}
      <div className="flex items-center gap-3">
        <button
          onClick={onGenerate}
          disabled={!canSubmit}
          className="rounded-full bg-brand-800 text-white px-6 py-3 hover:bg-brand-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Generando..." : "Generar presupuesto"}
        </button>

        {error && <div className="text-sm text-red-600">{error}</div>}
      </div>

      {/* Resultado */}
      {resultUrl && (
        <div className="rounded-2xl border border-base-dark bg-white p-6">
          <div className="text-lg font-serif text-brand-800">Resultado</div>
          <img src={resultUrl} alt="Resultado IA" className="mt-4 w-full rounded-xl border" />
        </div>
      )}
    </div>
  );
}
