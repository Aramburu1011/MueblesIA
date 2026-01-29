// lib/catalog/woods.ts

export const WOOD_INVENTORY = [
  {
    id: "03c_nogal_canaletto",
    name: "Nogal Canaletto",
    swatchImage: "/Materiales/Maderas/03C Nogal Canaletto.jpg",
    promptTag: `
Material:
- Dark walnut wood (Nogal Canaletto).
- Deep warm brown tone with elegant natural grain.
- Matte or soft satin finish.
`.trim(),
  },
  {
    id: "03r_cambrian_oak",
    name: "Cambrian Oak",
    swatchImage: "/Materiales/Maderas/03R Cambrian Oak.jpg",
    promptTag: `
Material:
- Cambrian oak wood.
- Medium warm-gray tone with realistic natural variation.
- Pronounced natural grain.
- Matte finish.
`.trim(),
  },
  {
    id: "04r_olmo_volga",
    name: "Olmo Volga",
    swatchImage: "/Materiales/Maderas/04R Olmo Volga.jpg",
    promptTag: `
Material:
- Light elm wood (Olmo Volga).
- Fine vertical grain, uniform appearance.
- Matte finish, calm and minimalist.
`.trim(),
  },
  {
    id: "07r_olmo_ontario",
    name: "Olmo Ontario",
    swatchImage: "/Materiales/Maderas/07R Olmo Ontario.jpg",
    promptTag: `
Material:
- Medium-tone elm wood (Olmo Ontario).
- Elegant vertical grain, warm and refined.
- Matte or soft satin finish.
`.trim(),
  },
  {
    id: "008_roble_bello",
    name: "Roble Bello",
    swatchImage: "/Materiales/Maderas/008 Roble Bello.jpg",
    promptTag: `
Material:
- Light warm oak wood (Roble Bello).
- Soft natural grain with subtle variation.
- Matte or soft satin finish, timeless look.
`.trim(),
  },
  {
    id: "08r_olmo_toronto",
    name: "Olmo Toronto",
    swatchImage: "/Materiales/Maderas/08R Olmo Toronto.jpg",
    promptTag: `
Material:
- Very light elm wood (Olmo Toronto).
- Extremely subtle grain, almost uniform.
- Matte finish, modern and clean.
`.trim(),
  },
] as const;

export type WoodId = (typeof WOOD_INVENTORY)[number]["id"];

export const WOOD_BY_ID = Object.fromEntries(
  WOOD_INVENTORY.map((w) => [w.id, w])
) as Record<WoodId, (typeof WOOD_INVENTORY)[number]>;

export function woodIdFromLabel(label: string | null | undefined) {
  const l = (label ?? "").trim().toLowerCase();
  if (!l) return null;

  const match = WOOD_INVENTORY.find(w => w.name.trim().toLowerCase() === l);
  return match?.id ?? null;
}

