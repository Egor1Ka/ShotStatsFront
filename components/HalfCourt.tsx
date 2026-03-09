"use client";

import React from "react";
import type { Zones } from "@/lib/types";
import { COURT_SIZE, getZoneCirclePosition } from "@/lib/zone-circle-positions";
import type { ZoneKey } from "@/lib/types";

const W = COURT_SIZE.W;
const H = COURT_SIZE.H;

const BASE_RADIUS = 12;
const RADIUS_SCALE = 1.5;
const MAX_RADIUS = 14;

/** Размер шрифта на кружках: маленький / средний / большой (в зависимости от радиуса кружка). */
const ZONE_FONT_SIZES = { small: 8, medium: 11, large: 13 } as const;

const getRadius = (attempts: number): number => {
  if (attempts <= 0) return 0;
  const r = BASE_RADIUS + Math.min(attempts * RADIUS_SCALE, 35);
  return Math.min(r, MAX_RADIUS);
};

/** Цвет кружка по проценту попаданий: >60% зелёный, <30% красный, 30–60% оранжевый. */
const getColorByAccuracy = (accuracyPct: number): string => {
  if (accuracyPct > 60) return "var(--theme-accuracy-high)";
  if (accuracyPct < 30) return "var(--theme-accuracy-low)";
  return "var(--theme-accuracy-mid)";
};

/** Цвет текста: на оранжевом и красном — чёрный для читаемости, на зелёном — белый. */
const getTextColorByAccuracy = (accuracyPct: number): string => {
  const isGreen = accuracyPct > 60;
  return isGreen ? "#ffffff" : "#0a0a0a";
};

interface HalfCourtProps {
  zones: Zones;
  className?: string;
}

export default function HalfCourt({ zones, className = "" }: HalfCourtProps) {
  const cx = W / 2;
  const threeY = 90;
  const threeR = 140;
  const threeLeft = cx - threeR;
  const threeRight = cx + threeR;

  const entries = (Object.entries(zones) ?? []) as [
    ZoneKey,
    { attempts: number; makes: number; accuracy_pct: number },
  ][];
  /** Если с бэкенда пришло makes > attempts (напр. 10/2 вместо 2/10), считаем что поля перепутаны. */
  const normalizeZoneStats = (
    makes: number,
    attempts: number
  ): { makes: number; attempts: number } => {
    if (makes > attempts) return { makes: attempts, attempts: makes };
    return { makes, attempts };
  };

  const withPosition = entries
    .filter(([, stats]) => stats && (stats.attempts > 0 || stats.makes > 0))
    .map(([key, stats]) => {
      const { makes: rawMakes, attempts: rawAttempts } = stats;
      const { makes, attempts } = normalizeZoneStats(rawMakes, rawAttempts);
      const accuracyPct =
        attempts > 0 ? Math.round((makes / attempts) * 1000) / 10 : 0;
      const pos = getZoneCirclePosition(key);
      return {
        key,
        cx: pos.cx,
        cy: pos.cy,
        radius: getRadius(attempts),
        color: getColorByAccuracy(accuracyPct),
        textColor: getTextColorByAccuracy(accuracyPct),
        attempts,
        makes,
      };
    });

  const keyW = 117; // ширина ключа (трапеции)
  const keyH = 120; // высота ключа
  const keyLeft = cx - keyW / 2; // левый край ключа

  const ftY = keyH; // y линии штрафного броска
  const ftRadius = 72; // радиус дуги штрафного броска

  const restrictedR = 21; // радиус ограниченной зоны (пунктир под кольцом)
  const restrictedY = 21; // y хорды ограниченной зоны

  const sideMargin = 3; // отступ от краёв по бокам

  const hoopR = 7.5; // радиус круга кольца
  const rimHalf = 9; // половина длины линии обода перед кольцом

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      aria-label="Половина баскетбольной площадки"
    >
      {/* Фон */}
      <rect width={W} height={H} fill="var(--theme-court-bg)" />

      {/* Внешний контур */}
      <rect
        x={1}
        y={1}
        width={W - 2}
        height={H - 2}
        fill="none"
        stroke="var(--theme-court-line)"
        strokeWidth={2.5}
      />

      {/* Ключ */}
      <rect
        x={keyLeft}
        y={0}
        width={keyW}
        height={keyH}
        fill="none"
        stroke="var(--theme-court-line)"
        strokeWidth={2}
      />

      {/* Линия штрафного броска */}
      <line
        x1={keyLeft}
        y1={ftY}
        x2={keyLeft + keyW}
        y2={ftY}
        stroke="var(--theme-court-line)"
        strokeWidth={2}
      />

      {/* Дуга штрафного броска */}
      <path
        d={`M ${keyLeft} ${ftY} A ${ftRadius} ${ftRadius} 0 0 0 ${keyLeft + keyW} ${ftY}`}
        fill="none"
        stroke="var(--theme-court-line)"
        strokeWidth={2}
      />

      {/* Ограниченная зона под кольцом — пунктир (дуга вверх, к лицевой) */}
      <path
        d={`M ${cx - restrictedR} ${restrictedY} A ${restrictedR} ${restrictedR} 0 0 0 ${cx + restrictedR} ${restrictedY}`}
        fill="none"
        stroke="var(--theme-court-line)"
        strokeWidth={1.2}
        strokeDasharray="4 3"
      />

      {/* Кольцо и край обода */}
      <circle
        cx={cx}
        cy={8}
        r={hoopR}
        fill="var(--theme-court-line)"
        stroke="var(--theme-court-line)"
        strokeWidth={1}
      />
      <line
        x1={cx - rimHalf}
        y1={4}
        x2={cx + rimHalf}
        y2={4}
        stroke="var(--theme-court-line)"
        strokeWidth={1.5}
      />

      {/* Трёхочковая: вертикали от лицевой до хорды, дуга от хорды вниз к площадке (sweep 0 = дуга вниз в нашей геометрии) */}
      <path
        d={`M ${threeLeft} 0 L ${threeLeft} ${threeY} A ${threeR} ${threeR} 0 0 0 ${threeRight} ${threeY} L ${threeRight} 0`}
        fill="none"
        stroke="var(--theme-court-line)"
        strokeWidth={2}
      />

      {/* Зоны: цвет по % (>60 зелёный, <30 красный, 30–60 оранжевый), текст чёрный/белый по контрасту */}
      {withPosition.map((item) => (
        <g key={item.key}>
          <circle
            cx={item.cx}
            cy={item.cy}
            r={item.radius}
            fill={item.color}
            fillOpacity={0.95}
            stroke="var(--theme-surface)"
            strokeWidth={1.8}
          />
          <text
            x={item.cx}
            y={item.cy}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={item.radius >= 14 ? ZONE_FONT_SIZES.large : item.radius >= 10 ? ZONE_FONT_SIZES.medium : ZONE_FONT_SIZES.small}
            fill={item.textColor}
            fontWeight="bold"
          >
            {item.makes}/{item.attempts}
          </text>
        </g>
      ))}
    </svg>
  );
}
