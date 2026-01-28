// lib/ai/prompts.ts

export const BASE_PROMPT = `
Photorealistic high-end interior product photography.
The output must look like a real furniture catalog photo, premium, clean, modern.
Keep straight lines, correct perspective, realistic materials, realistic lighting, sharp details.
`.trim();

export const STYLE_PRESETS = {
  mvp_v1: `
Minimal Scandinavian / Japandi vibe.
Neutral walls, soft daylight, calm palette, clean staging.
`,
} as const;

export const FURNITURE_PROMPTS = {
  armario_vitrina: `
A tall cabinet / display cabinet (vitrina) custom-made furniture.
Keep the same main structure as the reference image: doors, divisions, shelves, proportions.
`,
  armario_tv: `
A TV cabinet / media console custom-made furniture.
Keep the same main structure as the reference image: length, doors/drawers layout, proportions.
`,
  zapatero: `
A shoe cabinet (zapatero), compact storage furniture.
Keep the same main structure as the reference image: doors/drawers layout, proportions.
`,
  otro: `
A custom-made piece of furniture.
Keep the same main structure and silhouette as the reference image.
`,
} as const;

export const WOOD_PROMPTS = {
  sin_preferencia: ``,
  roble_claro: `Light oak wood, warm natural oak tone, visible grain.`,
  madera_miel: `Honey-toned wood, warm amber hue, natural grain.`,
  nogal_oscuro: `Dark walnut wood, rich deep brown tone, subtle grain.`,
  melamina_blanca: `White melamine finish, matte, clean modern surface.`,
} as const;

export const HANDLE_PROMPTS = {
  sin_preferencia: ``,
  u_negro: `Black U-shaped handles, modern, minimal.`,
  u_dorado: `Brass / gold U-shaped handles, elegant, minimal.`,
  push: `Handleless push-to-open system, no visible handles.`,
  mecanizado_en_madera: `Integrated wooden carved pulls (milled into the front), subtle and minimal.`,
} as const;

export const LEG_PROMPTS = {
  sin_preferencia: ``,
  metal_negras: `Black metal legs, slim, modern.`,
  metal_blancas: `White metal legs, slim, modern.`,
  madera: `Wooden legs, matching the wood tone, slim and minimal.`,
  sin_patas: `No legs, sits flush on the floor (plinth base).`,
} as const;

/**
 * NEGATIVE PROMPT (MUY IMPORTANTE)
 * - Evita que te meta pantallazos/web/texto
 * - Evita posters con letras raras
 * - Evita “inventarse” objetos extra
 */
export const NEGATIVE_PROMPT = `
cartoon, illustration, CGI, unrealistic, low quality, blurry, noise, pixelated, jpeg artifacts,
distorted geometry, warped perspective, broken furniture, extra legs, duplicate objects, floating objects,
text, letters, words, typography, watermark, signature, caption, subtitle, heading,
UI, user interface, website, webshop, ecommerce, product page, screenshot, browser, mobile screen, app icons, buttons,
poster, flyer, label, packaging, price tag, barcode, QR code, numbers, symbols, gibberish, illegible text,
frame border, margin, template, collage, split-screen,
messy background, clutter, busy scene, strong reflections, harsh lighting, living room, interior, room, wall, floor, ceiling, carpet, rug, window, curtain,
plants, vase, lamp, sofa, table, decor, picture frame, background scene, environment,
architecture, outdoor, people, hands
`.trim();

export type FurnitureType = keyof typeof FURNITURE_PROMPTS;
export type WoodType = keyof typeof WOOD_PROMPTS;
export type HandleType = keyof typeof HANDLE_PROMPTS;
export type LegType = keyof typeof LEG_PROMPTS;

export function buildPositivePrompt(args: {
  furnitureType: FurnitureType;
  style?: keyof typeof STYLE_PRESETS;
  woodType?: WoodType;
  handles?: HandleType;
  legs?: LegType;
  dimensionsCm?: { alto?: number | null; largo?: number | null; ancho?: number | null; profundidad?: number | null };
  userPrompt?: string;
}) {
  const {
    furnitureType,
    style = "mvp_v1",
    woodType = "sin_preferencia",
    handles = "sin_preferencia",
    legs = "sin_preferencia",
    dimensionsCm,
    userPrompt,
  } = args;

  const dimText = dimensionsCm
    ? [
        dimensionsCm.alto ? `height ${dimensionsCm.alto} cm` : null,
        dimensionsCm.largo ? `length ${dimensionsCm.largo} cm` : null,
        dimensionsCm.ancho ? `width ${dimensionsCm.ancho} cm` : null,
        dimensionsCm.profundidad ? `depth ${dimensionsCm.profundidad} cm` : null,
      ]
        .filter(Boolean)
        .join(", ")
    : "";

  const user = (userPrompt || "").trim();
  const userBlock = user
    ? `
User requirements (must follow strictly):
${user}
`
    : "";

  // Instrucciones “anti-lío”: que genere foto de catálogo y NO un póster con letras.
  const staging = `
Output requirements (STRICT):
- Isolated single furniture cutout (only the furniture), centered.
- Plain solid background (pure white).
- No room, no wall, no floor, no decor, no plants, no frames, no windows, no shadows on walls.
- Product packshot / studio photo, evenly lit, realistic materials.
- Keep the furniture proportions and structure from the reference image.
- No text in the image.
`;


  return `
${BASE_PROMPT}
${STYLE_PRESETS[style]}
${FURNITURE_PROMPTS[furnitureType]}

Materials & finishes:
${WOOD_PROMPTS[woodType]}
${HANDLE_PROMPTS[handles]}
${LEG_PROMPTS[legs]}

${dimText ? `Approx size (guide): ${dimText}. Keep proportions coherent.` : ""}

${userBlock}
${staging}
`.trim();
}
