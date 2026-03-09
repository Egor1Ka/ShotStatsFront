import type { ZoneKey } from "./types";

const DIRECTIONS = ["left_corner", "left_wing", "center", "right_wing", "right_corner"] as const;
const DISTANCES = ["close", "close_mid", "mid", "mid_far", "three"] as const;

const CX_BY_DIRECTION: Record<(typeof DIRECTIONS)[number], number> = {
  left_corner: 18,
  left_wing: 32,
  center: 50,
  right_wing: 68,
  right_corner: 82,
};

const CY_BY_DISTANCE: Record<(typeof DISTANCES)[number], number> = {
  close: 12,
  close_mid: 25,
  mid: 40,
  mid_far: 55,
  three: 68,
};

const buildPositions = (): Record<ZoneKey, { cx: number; cy: number }> => {
  const out = {} as Record<ZoneKey, { cx: number; cy: number }>;
  for (const d of DIRECTIONS) {
    for (const r of DISTANCES) {
      const key = `${d}_${r}` as ZoneKey;
      out[key] = { cx: CX_BY_DIRECTION[d], cy: CY_BY_DISTANCE[r] };
    }
  }
  out.unknown = { cx: 50, cy: 40 };
  return out;
};

/**
 * Positions for zone circles on the half-court SVG (viewBox 220×220).
 * 5 directions × 5 distances: close, close_mid, mid, mid_far, three.
 */
export const ZONE_POSITIONS = buildPositions();
