// lib/pricing.ts

/**
 * 💰 Sistema básico de cálculo de presupuesto
 * Basado en el tipo de madera, dimensiones y tipo de mueble.
 * Ideal para MVP (rápido y sin dependencias externas)
 */

// Precio por m² según el tipo de madera (en euros)
export const WOOD_PRICES_M2: Record<string, number> = {
  "03C Nogal Canaletto": 48,
  "03R Cambrian Oak": 42,
  "04R Olmo Volga": 44,
  "07R Olmo Ontario": 46,
  "008 Roble Bello": 50,
  "08R Olmo Toronto": 45,
};

// Factor de complejidad según tipo de mueble (afecta número de tableros y herrajes)
export const FURNITURE_COMPLEXITY: Record<string, number> = {
  armario_vitrina: 1.3,
  armario_tv: 1.2,
  zapatero: 1.0,
  otro: 1.1,
};

/**
 * Calcula el presupuesto estimado del mueble
 * @param alto - Altura del mueble (cm)
 * @param ancho - Ancho o largo (cm)
 * @param profundidad - Fondo o profundidad (cm)
 * @param woodLabel - Nombre de la madera seleccionada
 * @param furnitureType - Tipo de mueble
 */
export function estimatePrice({
  alto,
  ancho,
  profundidad,
  woodLabel,
  furnitureType,
}: {
  alto?: number | null;
  ancho?: number | null;
  profundidad?: number | null;
  woodLabel: string;
  furnitureType: string;
}) {
  const pricePerM2 = WOOD_PRICES_M2[woodLabel] ?? 45;
  const complexity = FURNITURE_COMPLEXITY[furnitureType] ?? 1.0;

  // Convertir a metros
  const h = (alto ?? 0) / 100;
  const w = (ancho ?? 0) / 100;
  const d = (profundidad ?? 0) / 100;

  // ⚙️ Aproximación de área de tableros (m²)
  // Se considera un mueble cerrado: 2 laterales, fondo, base, tapa y frontal.
  const estimatedAreaM2 = (2 * h * d + 2 * w * d + w * h) * 0.9;

  // 💶 Cálculo de coste base
  const materialCost = estimatedAreaM2 * pricePerM2 * complexity;

  // Extras fijos (herrajes, montaje, transporte)
  const assemblyCost = 60;
  const hardwareCost = 25;

  const total = materialCost + assemblyCost + hardwareCost;

  return {
    estimatedAreaM2: estimatedAreaM2.toFixed(2),
    materialCost: materialCost.toFixed(2),
    total: total.toFixed(2),
  };
}
