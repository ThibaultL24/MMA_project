// src/lib/design.ts
import { cookies } from "next/headers";
import { DESIGN_COOKIE, parseDesign, type DesignId } from "@/lib/design-constants";

export type { DesignId } from "@/lib/design-constants";
export { DESIGN_COOKIE, parseDesign, DESIGN_LABELS } from "@/lib/design-constants";

export async function getDesign(): Promise<DesignId> {
  const jar = await cookies();
  return parseDesign(jar.get(DESIGN_COOKIE)?.value);
}
