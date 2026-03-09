"use client";

import { useCallback, useEffect, useState } from "react";
import { getSessions, deleteSession } from "@/lib/history";
import { useAuth } from "@/contexts/AuthContext";
import { useLocale } from "@/contexts/LocaleContext";
import type { SavedSession } from "@/lib/types";
import type { LocaleId } from "@/lib/locale-config";
import HalfCourt from "./HalfCourt";
import ProgressCircle from "./ProgressCircle";

const LOCALE_TO_BCP47: Record<LocaleId, string> = {
  ru: "ru-RU",
  en: "en-US",
  uk: "uk-UA",
};

function formatDateShort(ts: number, locale: LocaleId): string {
  const bcp = LOCALE_TO_BCP47[locale];
  const str = new Date(ts).toLocaleDateString(bcp, {
    day: "numeric",
    month: "long",
  });
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatDateFull(ts: number, locale: LocaleId): string {
  const bcp = LOCALE_TO_BCP47[locale];
  return new Date(ts).toLocaleString(bcp, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getSessionAccuracy(session: SavedSession): number {
  if (session.shots_total <= 0) return 0;
  return Math.round((session.shots_made / session.shots_total) * 1000) / 10;
}

function SessionCard({
  session,
  isSelected,
  onSelect,
  onDelete,
  deleting,
  t,
  locale,
}: {
  session: SavedSession;
  isSelected: boolean;
  onSelect: () => void;
  onDelete: (e: React.MouseEvent) => void;
  deleting: boolean;
  t: (key: string) => string;
  locale: LocaleId;
}) {
  const title = session.source === "live" ? t("history.sourceLive") : t("history.sourceUpload");
  const accuracyPct = getSessionAccuracy(session);

  return (
    <button
      type="button"
      onClick={onSelect}
      className="app-card w-full p-4 text-left transition hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-page"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-2">
            <span className="app-label">—</span>
            <span className="truncate text-base font-medium text-[var(--theme-text)]">
              {title}
            </span>
          </div>
          <span className="text-sm text-label">{formatDateShort(session.timestamp, locale)}</span>
          <div className="mt-3">
            <p className="app-label">{t("history.score")}</p>
            <p className="font-display text-2xl font-bold leading-none text-[var(--theme-text)]">
              {session.shots_made}/{session.shots_total}
            </p>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="text-sm text-label">{t("history.completed")}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(e);
              }}
              disabled={deleting}
              className="border border-accent bg-accent px-2 py-1 font-mono text-xs font-bold uppercase tracking-wider text-white hover:opacity-90 disabled:opacity-50"
            >
              {deleting ? "…" : t("history.delete")}
            </button>
          </div>
        </div>
        <ProgressCircle value={accuracyPct} size={56} strokeWidth={4} />
      </div>
    </button>
  );
}

export default function History() {
  const [sessions, setSessions] = useState<SavedSession[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const { user } = useAuth();
  const { t, locale } = useLocale();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadSessions = useCallback(async () => {
    if (!user) {
      setSessions([]);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const list = await getSessions();
      setSessions(list);
    } catch (e) {
      setError(e instanceof Error ? e.message : t("history.loadError"));
      setSessions([]);
    } finally {
      setLoading(false);
    }
  }, [user, t]);

  useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  const selectSession = useCallback((id: string) => {
    setSelectedId(id);
  }, []);

  const selected = selectedId ? sessions.find((s) => s.id === selectedId) ?? null : null;

  const handleDelete = useCallback(
    async (e: React.MouseEvent, id: string) => {
      e.preventDefault();
      e.stopPropagation();
      setDeletingId(id);
      try {
        await deleteSession(id);
        if (selectedId === id) setSelectedId(null);
        await loadSessions();
      } finally {
        setDeletingId(null);
      }
    },
    [selectedId, loadSessions]
  );

  if (!user) {
    return (
      <div className="app-card p-6 text-center text-warning-text">
        {t("history.loginRequired")}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl uppercase tracking-wide text-[var(--theme-text)]">
          {t("history.title")}
        </h2>
        <button
          type="button"
          onClick={loadSessions}
          disabled={loading}
          className="app-card px-4 py-2 font-mono text-sm font-bold uppercase tracking-wider text-[var(--theme-text)] hover:opacity-90 disabled:opacity-50"
        >
          {loading ? t("history.loading") : t("history.refresh")}
        </button>
      </div>

      {error && (
        <p className="border border-accent bg-danger-bg px-4 py-3 font-mono text-sm text-accent" role="alert">
          {error}
        </p>
      )}

      {!loading && sessions.length === 0 && !error && (
        <p className="app-card border-dashed py-12 px-6 text-center text-label">
          {t("history.empty")}
        </p>
      )}

      {sessions.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              isSelected={selectedId === session.id}
              onSelect={() => selectSession(session.id)}
              onDelete={(e) => handleDelete(e, session.id)}
              deleting={deletingId === session.id}
              t={t}
              locale={locale}
            />
          ))}
        </div>
      )}

      {selected && (
        <div className="app-card p-6">
          <div className="mb-4 flex items-start justify-between gap-4">
            <h3 className="font-mono text-sm font-medium text-[var(--theme-text)]">
              {formatDateFull(selected.timestamp, locale)} — {selected.source === "live" ? t("history.sourceLive") : t("history.sourceUpload")}
            </h3>
            <button
              type="button"
              onClick={(e) => handleDelete(e, selected.id)}
              disabled={deletingId === selected.id}
              className="border border-accent bg-accent px-3 py-1.5 font-mono text-sm font-bold uppercase tracking-wider text-white hover:opacity-90 disabled:opacity-50"
            >
              {deletingId === selected.id ? "…" : t("history.delete")}
            </button>
          </div>
          <div className="mb-4 flex flex-wrap gap-6 font-mono text-sm text-label">
            <span>{t("history.made")}: {selected.shots_made}</span>
            <span>{t("history.total")}: {selected.shots_total}</span>
            <span>{t("history.accuracy")}: {getSessionAccuracy(selected).toFixed(1)}%</span>
          </div>
          <div>
            <p className="app-label mb-2">{t("history.zonesTitle")}</p>
            <HalfCourt zones={selected.zones} className="mx-auto h-[300px] w-full max-w-[330px] overflow-hidden" />
          </div>
        </div>
      )}
    </div>
  );
}
