const DIRECTIONS = ["left_corner", "left_wing", "center", "right_wing", "right_corner"] as const;
const DISTANCES = ["close", "close_mid", "mid", "mid_far", "three"] as const;

export type ZoneKey =
  | `${(typeof DIRECTIONS)[number]}_${(typeof DISTANCES)[number]}`
  | "unknown";

export interface ZoneStats {
  attempts: number;
  makes: number;
  accuracy_pct: number;
}

export type Zones = Partial<Record<ZoneKey, ZoneStats>>;

export interface HeatmapData {
  attempts: number[][];
  makes: number[][];
  size: [number, number];
  frame_size: [number, number] | null;
}

export interface FrameStats {
  shots_made: number;
  shots_total: number;
  shots_missed: number;
  accuracy: number;
  zones: Zones;
  heatmap: HeatmapData | null;
}

export interface ShotEvent {
  result: "make" | "miss";
  zone: ZoneKey;
  shots_made: number;
  shots_total: number;
  accuracy: number;
}

export interface AnalyzeResponse {
  shots_made: number;
  shots_total: number;
  accuracy: number;
  zones: Zones;
  heatmap: HeatmapData | null;
}

export type SessionSource = "live" | "upload";

export interface SavedSession {
  id: string;
  timestamp: number;
  source: SessionSource;
  shots_made: number;
  shots_total: number;
  accuracy: number;
  zones: Zones;
}
