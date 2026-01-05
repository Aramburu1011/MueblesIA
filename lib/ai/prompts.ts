// lib/ai/prompts.ts

/* =====================================================
   BASE PROMPT (MVP v1)
===================================================== */

export const BASE_PROMPT = `
Use the provided reference image as strict structural guidance.
Preserve the furniture silhouette, proportions, and camera angle from the reference image. Plain white studio background, soft natural daylight, no props except one plant or a framed picture

Overall style:
- Warm, timeless, refined furniture design.
- Realistic catalog-quality furniture photography.
- Natural materials with matte or soft satin finish.
- Balanced and calm aesthetic, not trendy or flashy.

Construction realism:
- Maintain realistic material thickness and joinery.
- Keep functional details such as doors and drawers.
- Avoid oversimplified flat surfaces.

Scene and lighting:
- Neutral interior environment.
- Soft natural daylight with gentle shadows.
- Clean background with no visual noise.

Restrictions:
- No people.
- No text, logos, watermarks, or labels.
- No decorative objects on or around the furniture.
- No extra furniture pieces added.

Output:
- Single furniture-focused image that looks like a real product catalog photo.
`;

/* =====================================================
   FURNITURE TYPE PROMPTS
===================================================== */

export const FURNITURE_PROMPTS = {
  armario_vitrina: `
Furniture type:
- Tall vertical cabinet or display cabinet.
- Closed storage with doors.
- If present, glass doors only in the upper section.
- No TV screen or media equipment.
`,
  armario_tv: `
Furniture type:
- Low horizontal TV cabinet or sideboard.
- Closed storage only: doors and/or drawers.
- No glass doors.
- No open shelves.
- Do not include a TV screen.
`,
  zapatero: `
Furniture type:
- Shoe cabinet with horizontal proportions.
- Closed storage only.
- Suitable door divisions for shoe storage.
`,
  otro: `
Furniture type:
- Keep the same furniture category as the reference image.
- Do not change the original furniture type.
`
};

/* =====================================================
   WOOD / MATERIAL PROMPTS
===================================================== */

export const WOOD_PROMPTS = {
  roble_claro: `
Material:
- Light oak wood.
- Warm light tone with subtle vertical grain.
`,
  madera_miel: `
Material:
- Honey-toned natural wood.
- Medium warm color with subtle grain.
`,
  nogal_oscuro: `
Material:
- Dark walnut wood.
- Deep warm brown tone with natural subtle grain.
`,
  melamina_blanca: `
Material:
- Matte white melamine.
- Clean, even surface, non-glossy.
`
};

/* =====================================================
   HANDLE PROMPTS
===================================================== */

export const HANDLE_PROMPTS = {
  u_negro: `
Handles:
- Slim U-shaped black metal handles.
- Matte finish, evenly aligned.
`,
  u_dorado: `
Handles:
- Slim U-shaped brushed gold handles.
- Elegant and minimal.
`,
  push: `
Handles:
- Push-to-open system.
- No visible external handles.
`,
  mecanizado_madera: `
Handles:
- Integrated carved wooden groove.
- Subtle and consistent across doors.
`
};

/* =====================================================
   LEG / BASE PROMPTS
===================================================== */

export const LEG_PROMPTS = {
  metal_negras: `
Legs:
- Slim black metal legs.
- Matte finish.
`,
  metal_blancas: `
Legs:
- Slim white metal legs.
- Matte finish.
`,
  madera: `
Legs:
- Wooden legs matching the main wood tone.
`,
  sin_patas: `
Base:
- No legs.
- Furniture sits on the floor with a subtle plinth or shadow gap.
`
};

/* =====================================================
   NEGATIVE PROMPT
===================================================== */

export const NEGATIVE_PROMPT = `
people, human, face, hands,
text, logo, watermark, labels,
tv, television, screen,
decorative objects, plants, vases, books, lamps,
extra furniture pieces,
open shelves, glass (for tv cabinet),
cartoon, illustration, CGI, unrealistic,
low quality, blurry, noise,
distorted geometry, warped perspective,
glossy plastic look, harsh lighting,
text, letters, words, typography, logo, watermark, brand, signature, caption, subtitle, heading,
ui, user interface, website, webshop, ecommerce, product page, screenshot, browser, mobile screen, app, icons, buttons,
poster, flyer, label, packaging,
numbers, symbols, gibberish, illegible text,
frame, border, margin, template, page layout,
background clutter, busy background,
low quality, blurry, pixelated, jpeg artifacts,
deformed furniture, warped geometry, broken legs, extra legs, duplicate objects, floating objects
`;