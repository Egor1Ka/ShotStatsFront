import type { ZoneKey } from "./types";

/** Размер площадки, под который подогнаны координаты ниже. HalfCourt должен использовать тот же W/H. */
export const COURT_SIZE = { W: 330, H: 330 } as const;

/**
 * Сохранённая раскладка кружков для 330×330. Ручные координаты в пикселях (0–330).
 * Ось: x — вправо, y — вниз; корзина сверху, лицевая внизу.
 */
export const ZONE_CIRCLE_POSITIONS: Partial<
  Record<ZoneKey, { cx: number; cy: number }>
> = {
  // close
  left_corner_close: { cx: 59, cy: 40 },
  left_wing_close: { cx: 106, cy: 40 },
  center_close: { cx: 165, cy: 40 },
  right_wing_close: { cx: 224, cy: 40 },
  right_corner_close: { cx: 271, cy: 40 },

  // close_mid
  left_corner_close_mid: { cx: 59, cy: 83 },
  left_wing_close_mid: { cx: 106, cy: 83 },
  center_close_mid: { cx: 165, cy: 83 },
  right_wing_close_mid: { cx: 224, cy: 83 },
  right_corner_close_mid: { cx: 271, cy: 83 },

  // mid
  left_corner_mid: { cx: 59, cy: 132 },
  left_wing_mid: { cx: 106, cy: 132 },
  center_mid: { cx: 165, cy: 132 },
  right_wing_mid: { cx: 224, cy: 132 },
  right_corner_mid: { cx: 271, cy: 132 },

  // // mid_far
  left_corner_mid_far: { cx: 80, cy: 160 },
  left_wing_mid_far: { cx: 120, cy: 182 },
  center_mid_far: { cx: 165, cy: 182 },
  right_wing_mid_far: { cx: 214, cy: 182 },
  right_corner_mid_far: { cx: 250, cy: 160 },

  // // three — на дуге: center (165, 90), R=140 → y = 90 + sqrt(140² - (x-165)²)
  left_corner_three: { cx: 25, cy: 40 },
  left_wing_three: { cx: 50, cy: 170 },
  center_three: { cx: 165, cy: 230 },
  right_wing_three: { cx: 280, cy: 170 },
  right_corner_three: { cx: 305, cy: 40 },

  unknown: { cx: 165, cy: 132 },
};

const DEFAULT_POS = { cx: 165, cy: 132 };

export function getZoneCirclePosition(key: ZoneKey): {
  cx: number;
  cy: number;
} {
  return ZONE_CIRCLE_POSITIONS[key] ?? DEFAULT_POS;
}
