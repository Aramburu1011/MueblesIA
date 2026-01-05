"use client";
import { useRef } from "react";

export type UiFile = { name: string; url?: string; file?: File };

export default function UploaderUI({
  files = [],
  onPick,            // (picked: File[]) => void
  onRemove,          // (index: number) => void
  accept = "image/*,application/pdf",
  multiple = true,
}: {
  files?: UiFile[];
  onPick?: (picked: File[]) => void;
  onRemove?: (index: number) => void;
  accept?: string;
  multiple?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div className="grid gap-3">
      <div
        className="rounded-xl border border-dashed px-4 py-6 bg-white text-center cursor-pointer hover:bg-gray-50"
        onClick={() => inputRef.current?.click()}
      >
        <div className="text-sm text-gray-600">Arrastra aquí o haz clic para seleccionar</div>
        <div className="text-xs text-gray-500 mt-1">Imágenes o PDF (máx. 10MB c/u)</div>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={(e) => {
            if (!e.target.files?.length) return;
            onPick?.(Array.from(e.target.files));
            e.currentTarget.value = ""; // permite volver a elegir el mismo archivo
          }}
        />
      </div>

      {files.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {files.map((f, i) => (
            <div key={i} className="relative rounded-lg overflow-hidden border bg-white">
              {f.url && !/\.pdf($|\?)/i.test(f.url) ? (
                <img src={f.url} alt={f.name} className="w-full h-32 object-cover" />
              ) : (
                <div className="h-32 flex items-center justify-center text-xs text-gray-600 p-2">
                  {f.name || "PDF"}
                </div>
              )}
              <button
                type="button"
                onClick={() => onRemove?.(i)}
                className="absolute top-1 right-1 bg-white/90 border rounded-md px-2 py-0.5 text-xs hover:bg-white"
                aria-label="Eliminar"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
