"use client";

import type { Zones } from "@/lib/types";
import { useLocale } from "@/contexts/LocaleContext";
import { useAnalysisProgress } from "@/hooks/useAnalysisProgress";
import { useVideoAnalysis } from "@/hooks/useVideoAnalysis";
import { useVideoThumbnail } from "@/hooks/useVideoThumbnail";
import AnalysisProgressBar from "./AnalysisProgressBar";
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
  const { t } = useLocale();
  const {
    file,
    loading,
    error,
    result,
    dragOver,
    onFileChange,
    onDrop,
    onDragOver,
    onDragLeave,
    onSubmit,
  } = useVideoAnalysis();

  const progress = useAnalysisProgress(loading);
  const thumbnail = useVideoThumbnail(file);
  const zones: Zones = result?.zones ?? {};

  return (
    <div className="space-y-6">
      <div className="bg-content rounded-xl p-6">
        <h2 className="text-lg font-semibold uppercase tracking-wide text-[var(--theme-text)] mb-6">
          {t("upload.title")}
        </h2>

        <form onSubmit={onSubmit} className="space-y-6">
          <div
            onDrop={onDrop}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            className={`rounded-xl border-2 border-dashed transition overflow-hidden ${dragOver ? "border-accent bg-dropzone/80" : "border-border bg-dropzone"}`}
          >
            {thumbnail ? (
              <div>
                <div className="relative">
                  <img
                    src={thumbnail}
                    alt={t("upload.videoPreviewAlt")}
                    className="w-full max-h-64 object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-4 py-3">
                    <p className="text-sm text-white truncate">{file?.name}</p>
                  </div>
                </div>
                <div className="px-4 py-3 border-t border-border flex items-center justify-between">
                  <p className="text-xs text-label">{t("upload.videoSelected")}</p>
                  <label className="rounded-lg bg-modal border border-border text-[var(--theme-text)] text-xs font-medium py-1.5 px-3 cursor-pointer hover:opacity-90 transition">
                    {t("upload.changeFile")}
                    <input type="file" accept="video/*" onChange={onFileChange} className="hidden" />
                  </label>
                </div>
              </div>
            ) : (
              <div className="py-12 px-6 flex flex-col items-center justify-center">
                <UploadIcon className="text-label mb-4" />
                <p className="text-lg font-medium text-[var(--theme-text)] mb-1">
                  {t("upload.dragHint")}
                </p>
                <p className="text-sm text-label mb-4">{t("upload.formats")}</p>
                <label className="rounded-lg bg-modal border border-border text-[var(--theme-text)] font-medium py-2 px-4 cursor-pointer hover:opacity-90 transition">
                  {t("upload.selectFile")}
                  <input type="file" accept="video/*" onChange={onFileChange} className="hidden" />
                </label>
              </div>
            )}
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading || !file}
              className="rounded-lg bg-accent px-6 py-2 text-[var(--theme-text)] font-medium hover:opacity-90 disabled:opacity-50 transition"
            >
              {loading ? t("upload.analyzing") : t("upload.startAnalysis")}
            </button>
          </div>

          <AnalysisProgressBar progress={progress} />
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
              <p className="text-sm uppercase tracking-wide text-label">{t("upload.shotsTotal")}</p>
              <p className="mt-1 text-4xl font-bold text-[var(--theme-text)]">{result.shots_total}</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-wide text-label">{t("upload.shotsMade")}</p>
              <p className="mt-1 text-4xl font-bold text-[var(--theme-text)]">{result.shots_made}</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-wide text-label">{t("upload.shotsMissed")}</p>
              <p className="mt-1 text-4xl font-bold text-miss">{result.shots_total - result.shots_made}</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-wide text-label">{t("upload.accuracy")}</p>
              <p className="mt-1 text-4xl font-bold text-accent">
                {typeof result.accuracy === "number" ? result.accuracy.toFixed(1) : result.accuracy}%
              </p>
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-wide text-label">{t("upload.zonesTitle")}</p>
            <HalfCourt zones={zones} className="h-[300px] w-full max-w-[330px] mx-auto rounded-xl overflow-hidden" />
          </div>
        </div>
      )}
    </div>
  );
}
