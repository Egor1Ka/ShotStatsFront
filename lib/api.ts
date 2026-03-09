import type { AnalyzeResponse } from "./types";

const getBaseUrl = (): string => {
  if (typeof window === "undefined") {
    return process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
  }
  return process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
};

export const getWsUrl = (): string => {
  const base = getBaseUrl();
  const wsProtocol = base.startsWith("https") ? "wss" : "ws";
  const host = base.replace(/^https?:\/\//, "");
  return `${wsProtocol}://${host}/stream`;
};

export const getAnalyzeUrl = (): string => `${getBaseUrl()}/analyze`;

/** Загрузка через прокси /api/analyze, чтобы избежать ошибки парсинга multipart на бэкенде. */
export const analyzeVideo = async (file: File): Promise<AnalyzeResponse> => {
  const formData = new FormData();
  formData.append("file", file, file.name);
  const url =
    typeof window === "undefined"
      ? getAnalyzeUrl()
      : "/api/analyze";
  const response = await fetch(url, {
    method: "POST",
    body: formData,
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Analyze failed: ${response.status}`);
  }
  const raw = await response.json() as Record<string, unknown>;
  return {
    shots_made: Number(raw.shots_made) || 0,
    shots_total: Number(raw.shots_total) || 0,
    accuracy: Number(raw.accuracy) ?? 0,
    zones: (raw.zones && typeof raw.zones === "object" && !Array.isArray(raw.zones)) ? (raw.zones as AnalyzeResponse["zones"]) : {},
    heatmap: raw.heatmap && typeof raw.heatmap === "object" ? (raw.heatmap as AnalyzeResponse["heatmap"]) : null,
  };
};
