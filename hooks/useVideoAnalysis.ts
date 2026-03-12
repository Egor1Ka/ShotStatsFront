"use client";

import { useCallback, useState } from "react";
import { analyzeVideo } from "@/lib/api";
import { saveSession } from "@/lib/history";
import { notifyBillingUpdated } from "@/lib/billingEvents";
import { useAnalyzing } from "@/contexts/AnalyzingContext";
import { useLocale } from "@/contexts/LocaleContext";
import type { AnalyzeResponse } from "@/lib/types";

const buildSessionPayload = (data: AnalyzeResponse) => ({
  source: "upload" as const,
  shots_made: data.shots_made,
  shots_total: data.shots_total,
  accuracy: data.accuracy,
  zones: data.zones ?? {},
});

const extractError = (t: (key: string) => string) => (err: unknown) =>
  err instanceof Error ? err.message : t("upload.analysisError");

export function useVideoAnalysis() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const { setIsAnalyzing } = useAnalyzing();
  const { t } = useLocale();

  const resetFileState = useCallback((f: File | null) => {
    setFile(f);
    setError("");
    setResult(null);
  }, []);

  const onFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const chosen = e.target.files?.[0];
      resetFileState(chosen ?? null);
    },
    [resetFileState]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const dropped = e.dataTransfer.files?.[0];
      if (dropped && dropped.type.startsWith("video/")) resetFileState(dropped);
    },
    [resetFileState]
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
        setError(t("upload.selectFileError"));
        return;
      }
      setError("");
      setResult(null);
      setLoading(true);
      setIsAnalyzing(true);
      try {
        const data = await analyzeVideo(file);
        setResult({ ...data });
        await saveSession(buildSessionPayload(data));
        notifyBillingUpdated();
      } catch (err) {
        setError(extractError(t)(err));
      } finally {
        setLoading(false);
        setIsAnalyzing(false);
      }
    },
    [file, setIsAnalyzing, t]
  );

  return {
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
  };
}
