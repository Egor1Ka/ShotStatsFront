"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getWsUrl } from "@/lib/api";
import { saveSession } from "@/lib/history";
import { notifyBillingUpdated } from "@/lib/billingEvents";
import { useLocale } from "@/contexts/LocaleContext";
import type { FrameStats, Zones } from "@/lib/types";
import HalfCourt from "./HalfCourt";

const JPEG_QUALITY = 0.7;
const CAPTURE_WIDTH = 640;
const CAPTURE_HEIGHT = 480;

export default function LiveStream() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);

  const [status, setStatus] = useState<"idle" | "connecting" | "live" | "stopped" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [stats, setStats] = useState<FrameStats | null>(null);
  const lastStatsRef = useRef<FrameStats | null>(null);
  const { t } = useLocale();

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  }, []);

  const closeWs = useCallback(() => {
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
  }, []);

  const sendFrame = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ws = wsRef.current;
    if (!video || !canvas || !ws || ws.readyState !== WebSocket.OPEN || !video.videoWidth) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = CAPTURE_WIDTH;
    canvas.height = CAPTURE_HEIGHT;
    ctx.drawImage(video, 0, 0, CAPTURE_WIDTH, CAPTURE_HEIGHT);
    canvas.toBlob(
      (blob) => {
        if (blob && ws.readyState === WebSocket.OPEN) ws.send(blob);
      },
      "image/jpeg",
      JPEG_QUALITY
    );
  }, []);

  const loop = useCallback(() => {
    sendFrame();
    rafRef.current = requestAnimationFrame(loop);
  }, [sendFrame]);

  const startLive = useCallback(async () => {
    setErrorMessage("");
    setStatus("connecting");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: CAPTURE_WIDTH }, height: { ideal: CAPTURE_HEIGHT } },
      });
      streamRef.current = stream;

      const video = videoRef.current;
      if (video) {
        video.srcObject = stream;
        await video.play();
      }

      const wsUrl = getWsUrl();
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.binaryType = "arraybuffer";
      ws.onopen = () => {
        setStatus("live");
        setStats(null);
        rafRef.current = requestAnimationFrame(loop);
      };

      ws.onmessage = (event) => {
        if (typeof event.data !== "string") return;
        try {
          const data = JSON.parse(event.data) as Record<string, unknown>;
          const frameStatsPayload =
            (data.frame_stats as FrameStats | undefined) ??
            (data.event === "frame_stats" || data.event === "session_started" || data.event === "session_finished" || data.event === "status"
              ? {
                  shots_made: data.shots_made as number,
                  shots_total: data.shots_total as number,
                  shots_missed: data.shots_missed as number,
                  accuracy: data.accuracy as number,
                  zones: (data.zones as FrameStats["zones"]) ?? {},
                  heatmap: (data.heatmap as FrameStats["heatmap"]) ?? null,
                }
              : undefined);
          if (frameStatsPayload) {
            lastStatsRef.current = frameStatsPayload;
            setStats(frameStatsPayload);
          }
          if (data.event === "session_finished" || data.session_finished) {
            const final = frameStatsPayload ?? lastStatsRef.current;
            if (final) {
              saveSession({
                source: "live",
                shots_made: final.shots_made,
                shots_total: final.shots_total,
                accuracy: final.accuracy,
                zones: final.zones ?? {},
              })
                .then(() => notifyBillingUpdated())
                .catch(() => {
                  // Session not saved (e.g. not logged in); user can still see result on screen
                });
            }
            cancelAnimationFrame(rafRef.current);
            stopCamera();
            closeWs();
            setStatus("stopped");
          }
        } catch {
          // ignore non-JSON
        }
      };

      ws.onerror = () => {
        setStatus("error");
        setErrorMessage(t("live.wsError"));
      };
      ws.onclose = () => {
        if (status === "live") {
          cancelAnimationFrame(rafRef.current);
          stopCamera();
        }
      };
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : t("live.cameraError"));
    }
  }, [loop, status, closeWs, stopCamera, t]);

  const stopLive = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    const ws = wsRef.current;
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ action: "stop" }));
    }
    stopCamera();
    closeWs();
    setStatus("stopped");
  }, [stopCamera, closeWs]);

  useEffect(() => {
    return () => {
      cancelAnimationFrame(rafRef.current);
      stopCamera();
      closeWs();
    };
  }, [stopCamera, closeWs]);

  const zones: Zones = stats?.zones ?? {};
  const showStats = (status === "live" || status === "stopped") && stats;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={startLive}
          disabled={status === "connecting" || status === "live"}
          className="rounded-lg bg-accent px-4 py-2 text-[var(--theme-text)] font-medium hover:opacity-90 disabled:opacity-50"
        >
          {status === "connecting" ? t("live.connecting") : t("live.start")}
        </button>
        <button
          type="button"
          onClick={stopLive}
          disabled={status !== "live"}
          className="rounded-lg bg-modal border border-border px-4 py-2 text-[var(--theme-text)] font-medium hover:opacity-90 disabled:opacity-50"
        >
          {t("live.stop")}
        </button>
      </div>

      {errorMessage && (
        <p className="rounded-xl bg-danger-bg px-4 py-3 text-danger" role="alert">
          {errorMessage}
        </p>
      )}

      {showStats && (
        <div className="bg-card-dark rounded-xl p-6 grid grid-cols-2 sm:grid-cols-4 gap-6">
          <div>
            <p className="text-sm uppercase tracking-wide text-label">{t("live.shotsTotal")}</p>
            <p className="mt-1 text-4xl font-bold text-[var(--theme-text)]">{stats.shots_total}</p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-wide text-label">{t("live.shotsMade")}</p>
            <p className="mt-1 text-4xl font-bold text-[var(--theme-text)]">{stats.shots_made}</p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-wide text-label">{t("live.shotsMissed")}</p>
            <p className="mt-1 text-4xl font-bold text-miss">{stats.shots_missed}</p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-wide text-label">{t("live.accuracy")}</p>
            <p className="mt-1 text-4xl font-bold text-accent">
              {typeof stats.accuracy === "number" ? stats.accuracy.toFixed(1) : stats.accuracy}%
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="relative flex-1">
          <video
            ref={videoRef}
            muted
            playsInline
            className="max-h-[400px] w-full rounded-xl border border-border bg-black object-contain"
            style={{ display: status === "live" || status === "stopped" ? "block" : "none" }}
          />
          <canvas ref={canvasRef} className="hidden" width={CAPTURE_WIDTH} height={CAPTURE_HEIGHT} />
          {status === "idle" && (
            <div className="flex aspect-video items-center justify-center rounded-xl border-2 border-dashed border-border bg-content text-label">
              {t("live.cameraHint")}
            </div>
          )}
        </div>

        <div className="flex-shrink-0">
          <p className="mb-2 text-sm font-medium uppercase tracking-wide text-label">{t("live.zonesTitle")}</p>
          <HalfCourt zones={zones} className="h-[300px] w-full max-w-[330px] rounded-xl overflow-hidden" />
        </div>
      </div>
    </div>
  );
}
