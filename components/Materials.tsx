"use client";

import Image from "next/image";
import { WOOD_INVENTORY } from "@/lib/catalog/woods";

export default function Materials() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {WOOD_INVENTORY.map((w) => (
        <article
          key={w.id}
          className="group rounded-2xl border border-black/10 bg-white p-3 shadow-sm transition hover:shadow-md"
        >
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-black/5">
            <Image
              src={w.swatchImage}
              alt={w.name}
              fill
              className="object-cover transition group-hover:scale-[1.02]"
              sizes="(max-width: 1024px) 33vw, 16vw"
            />
          </div>

          <div className="mt-3 text-sm font-medium text-brand-800">
            {w.name}
          </div>
        </article>
      ))}
    </div>
  );
}
