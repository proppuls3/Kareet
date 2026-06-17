/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename pulse-canvas/src/lib/utils.ts
 * @purpose Core logic and UI components.
 * ---------------------------------------------------------------------------
 */

import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
