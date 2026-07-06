"use client";

import { useMediaQuery } from "@mantine/hooks";

const MOBILE_BREAKPOINT = "(max-width: 768px)";

/**
 * Detects mobile screens (width <= 768px).
 * Returns `undefined` during SSR/hydration (before mount).
 */
export function useIsMobile(): boolean | undefined {
  return useMediaQuery(MOBILE_BREAKPOINT);
}
