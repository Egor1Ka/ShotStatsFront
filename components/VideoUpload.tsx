"use client";

import { useCallback, useState } from "react";
import { analyzeVideo } from "@/lib/api";
import { saveSession } from "@/lib/history";
import { notifyBillingUpdated } from "@/lib/billingEvents";
import type { AnalyzeResponse, Zones } from "@/lib/types";
import HalfCourt from "./HalfCourt";

function UploadIcon({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  );
}

export default function VideoUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const onFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const chosen = e.target.files?.[0];
    setFile(chosen ?? null);
    setError("");
    setResult(null);
  }, []);

  const setFileFromDrop = useCallback((f: File | null) => {
    setFile(f);
    setError("");
    setResult(null);
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const f = e.dataTransfer.files?.[0];
      if (f?.type.startsWith("video/")) setFileFromDrop(f);
    },
    [setFileFromDrop]
  );

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const onDragLeave = useCallback(() => {
    setDragOver(false);
  }, []);

  const onSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!file) {
        setError("Выберите файл");
        return;
      }
      setError("");
      setResult(null);
      setLoading(true);
      try {
        const data = await analyzeVideo(file);
        setResult({ ...data });
        await saveSession({
          source: "upload",
          shots_made: data.shots_made,
          shots_total: data.shots_total,
          accuracy: data.accuracy,
          zones: data.zones ?? {},
        });
        notifyBillingUpdated();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Ошибка анализа");
      } finally {
        setLoading(false);
      }
    },
    [file]
  );

  const zones: Zones = result?.zones ?? {};

  return (
    <div className="space-y-6">
      <div className="bg-content rounded-xl p-6">
        <h2 className="text-lg font-semibold uppercase tracking-wide text-[var(--theme-text)] mb-6">
          Анализ записи
        </h2>

        <form onSubmit={onSubmit} className="space-y-6">
          <div
            onDrop={onDrop}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            className={`rounded-xl border-2 border-dashed py-12 px-6 flex flex-col items-center justify-center transition ${dragOver ? "border-accent bg-dropzone/80" : "border-border bg-dropzone"}`}
          >
            <UploadIcon className="text-label mb-4" />
            <p className="text-lg font-medium text-[var(--theme-text)] mb-1">
              Перетащите видео сюда
            </p>
            <p className="text-sm text-label mb-4">MP4, MOV до 500 МБ</p>
            <label className="rounded-lg bg-modal border border-border text-[var(--theme-text)] font-medium py-2 px-4 cursor-pointer hover:opacity-90 transition">
              Выбрать файл
              <input
                type="file"
                accept="video/*"
                onChange={onFileChange}
                className="hidden"
              />
            </label>
            {file && (
              <p className="mt-3 text-sm text-label truncate max-w-full px-4">
                {file.name}
              </p>
            )}
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading || !file}
              className="rounded-lg bg-accent px-6 py-2 text-[var(--theme-text)] font-medium hover:opacity-90 disabled:opacity-50 transition"
            >
              {loading ? "Анализ…" : "Начать анализ"}
            </button>
          </div>
        </form>
      </div>

      {error && (
        <p className="rounded-xl bg-danger-bg px-4 py-3 text-danger" role="alert">
          {error}
        </p>
      )}

      {result != null && (
        <div key={`${result.shots_total}-${result.shots_made}-${result.accuracy}`} className="space-y-6">
          <div className="bg-card-dark rounded-xl p-6 grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <p className="text-sm uppercase tracking-wide text-label">Всего бросков</p>
              <p className="mt-1 text-4xl font-bold text-[var(--theme-text)]">{result.shots_total}</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-wide text-label">Попаданий</p>
              <p className="mt-1 text-4xl font-bold text-[var(--theme-text)]">{result.shots_made}</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-wide text-label">Промахов</p>
              <p className="mt-1 text-4xl font-bold text-miss">{result.shots_total - result.shots_made}</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-wide text-label">Точность</p>
              <p className="mt-1 text-4xl font-bold text-accent">
                {typeof result.accuracy === "number" ? result.accuracy.toFixed(1) : result.accuracy}%
              </p>
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-wide text-label">Зоны по полу</p>
            <HalfCourt zones={zones} className="h-[300px] w-full max-w-[330px] mx-auto rounded-xl overflow-hidden" />
          </div>
        </div>
      )}
    </div>
  );
}
