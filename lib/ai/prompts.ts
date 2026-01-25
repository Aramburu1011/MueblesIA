// lib/ai/prompts.ts

/* =====================================================
   BASE PROMPT (MVP v1.2 - collage guidance + material lock ready)
===================================================== */

export const BASE_PROMPT = `
The provided reference image is a COMPOSITE (collage) with two zones:

ZONE A (LEFT, LARGE):
- This zone defines the furniture structure.
- Use it as strict structural guidance: silhouette, proportions, panel layout, and camera angle.
- Preserve the exact geometry and perspective from this zone.

ZONE B (RIGHT, SMALL):
- This zone is a real wood swatch reference.
- Use it strictly and exclusively for: wood color, tone, grain pattern, and finish.
- The final furniture material must match this swatch as closely as possible.

Output must be a CLEAN product photo: one single furniture item isolated on a plain white studio background.
- **The ONLY visible element should be the piece of furniture. No background elements should be visible.**
- **Do NOT include any room environment, floor, wall, corners, skirting boards, or interior staging.**
- **Do NOT include any plants, baskets, decor, other furniture, or props.**
- **Do NOT include any additional elements like lamps, tables, or vases.**

IMPORTANT:
- The background must be **plain white** with no texture or variations.
- **Only the piece of furniture should be visible**. No other objects, no background clutter, no environment.
- Ignore any wood/material appearance visible in Zone A.
- Do NOT invent or reinterpret the wood color.
- Do NOT blend multiple woods or create random color variation.

Image style:
- **Modern minimalist design**, with **simple geometric shapes** and **clean lines**.
- **Natural wood finish**, preferably **light wood**, with a **soft satin or matte finish** (no glossy plastic).
- **Functional design**, with **no extra decoration** or complex patterns. The focus is on **practicality** and simplicity.
- **Warm, refined, timeless look** suitable for modern interior design.
- Simple, **linear design** with clear, practical storage elements.

Construction realism:
- Realistic panel thickness, edges, and joinery.
- Functional details: doors/drawers must look usable and aligned.
- No melted surfaces, no impossible geometry.

Scene and lighting:
- **Plain white studio background only**. No other elements should be visible.
- Soft natural daylight, gentle shadows.
- Centered composition, eye-level camera, realistic perspective.

Props:
- No props by default.
- If a prop is allowed, include only ONE: either a small plant OR a simple framed picture (minimal, neutral).

Restrictions:
- Single furniture piece only.
- No people.
- No text, logos, watermarks, labels.
- No additional furniture pieces, no room clutter.
- **Do not include any room elements or background elements.**

Output:
- One furniture-focused image that looks like a real product catalog photo, **isolated and centered**, with **no background or room clutter**.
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
- Suitable door divisions for shoe storage (tilt-out or hinged doors).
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
- Visible real wood texture (no printed pattern).
`,
  madera_miel: `
Material:
- Honey-toned natural wood.
- Medium warm color with subtle grain.
- Matte finish, not glossy.
`,
  nogal_oscuro: `
Material:
- Dark walnut wood.
- Deep warm brown tone with subtle natural grain.
- Matte or soft satin finish.
`,
  melamina_blanca: `
Material:
- Matte white melamine.
- Clean, even surface, non-glossy.
- Realistic edge banding (subtle).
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
- Elegant, minimal, not shiny.
`,
  push: `
Handles:
- Push-to-open system.
- No visible external handles.
`,
  mecanizado_madera: `
Handles:
- Integrated carved wooden groove.
- Subtle, consistent across doors and drawers.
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
- Correct load-bearing placement (no floating look).
`,
  metal_blancas: `
Legs:
- Slim white metal legs.
- Matte finish.
- Correct load-bearing placement (no floating look).
`,
  madera: `
Legs:
- Wooden legs matching the main wood tone.
- Realistic joinery at leg connection points.
`,
  sin_patas: `
Base:
- No legs.
- Furniture sits on the floor with a subtle plinth or shadow gap.
`
};

/* =====================================================
   MATERIAL LOCK (use when wood swatch is provided)
===================================================== */

export const MATERIAL_LOCK = `
Material lock (CRITICAL):
- - The small square image is a material reference only, not an object or decoratio, it has to be used to generate de imaga, focused on that color and texture
- Do NOT render the swatch, panel, strip, sample board, or any secondary image inside the final photo.
- Apply the wood swatch ONLY to the furniture surfaces (doors, sides, top, front).
- Keep background/walls/floor neutral and NOT wood (plain white studio background).
- The final image must contain ONLY the single furniture piece on a plain white studio background.
Color fidelity:
- The final furniture color must MATCH the wood swatch exactly.
- Do NOT shift the hue, warmth, saturation, or brightness.
- Do NOT neutralize or beautify the wood tone.
- Treat the wood swatch as a physical sample provided by a manufacturer.
- Accuracy is more important than aesthetic reinterpretation.




Wood matching:
- Match the furniture wood color, tone, and grain to the provided swatch (Zone B) as closely as possible.
- Use ONLY this wood material across all visible surfaces (doors, sides, top, base, shelves if any).
- No mixing woods, no random hue shifts, no creative recoloring, no gradients.

Ignore:
- Ignore any wood/material visible in Zone A (structure image). Use Zone A only for geometry.
`;


/* =====================================================
   NEGATIVE PROMPT
===================================================== */

export const NEGATIVE_PROMPT = `
people, human, face, hands,
text, letters, words, logo, watermark, labels, brand, signature,
tv, television, screen,
extra furniture pieces, duplicate furniture, room clutter,
open shelves (for tv cabinet), glass doors (for tv cabinet),
cartoon, illustration, anime, CGI, 3d render, unreal engine,
low quality, blurry, pixelated, jpeg artifacts, noise,
distorted geometry, warped perspective, deformed furniture,
broken legs, extra legs, floating objects,
harsh lighting, strong reflections, glossy plastic look,
ui, user interface, website, webshop, ecommerce page, screenshot, browser, app, icons, buttons,
frame border, template, page layout,
room, interior, staged room, lifestyle, home interior,
wall, floor, skirting board, baseboard, corner, window, curtain,
plant, leaves, vase, basket, rug, books, lamp, decor, decoration,
other furniture, sideboard, chest of drawers, table, chair,
wood sample, swatch, sample board, panel, wood strip, material board,
second image, split image, collage, inset image,
wooden wall, wood panel wall, wood background, wood room, wood floor, wall made of wood,
background, environment, interior, objects, table, shelf, drawer, light, decorations, items, other furniture,
`;



