// src/lib/design-constants.ts

export const DESIGN_COOKIE = "fmmaf-design";

export type DesignId = "main" | "v2" | "v3";

export function parseDesign(value: string | undefined | null): DesignId {
  if (value === "main" || value === "v2" || value === "v3") return value;
  return "v3";
}

/** Descriptions longues (accessibilité / aide) — uniquement couleurs et ambiance */
export const DESIGN_LABELS: Record<DesignId, string> = {
  main: "Fond sombre, accents rouges",
  v2: "Fond gris béton, accents jaune or",
  v3: "Fond noir, néon vert",
};

/** Libellés courts sur les boutons — couleurs dominantes */
export const DESIGN_SHORT: Record<DesignId, string> = {
  main: "Rouge",
  v2: "Jaune",
  v3: "Néon",
};

