"use client";

import { useLocale } from "@/contexts/LocaleContext";

type Props = {
  progress: number;
};

export default function AnalysisProgressBar({ progress }: Props) {
  const { t } = useLocale();

  if (progress === 0) return null;

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-label">
        <span>{progress < 100 ? t("upload.progressProcessing") : t("upload.progressDone")}</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-border overflow-hidden">
        <div
          className="h-full bg-accent rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
