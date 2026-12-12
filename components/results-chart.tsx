"use client";

import { useState } from "react";

export type ResultsChartData = {
  heading: string;
  intro?: string;
  /** Tick labels along the x axis, one per measured budget. */
  xLabels: string[];
  xTitle: string;
  yMin: number;
  yMax: number;
  yTicks: number[];
  /** Series in fixed colour order: slot 1, 2, 3. Colour follows the series in every panel. */
  series: string[];
  panels: {
    title: string;
    /** values[seriesIndex][xIndex], in percent. */
    values: number[][];
    reference?: { label: string; value: number };
    chanceNote?: string;
  }[];
  caption: string;
};

const SHAPES = ["circle", "square", "diamond"] as const;
const SLOT_VARS = ["var(--s1)", "var(--s2)", "var(--s3)"];

function Marker({ shape, x, y, color, size = 8 }: { shape: (typeof SHAPES)[number]; x: number; y: number; color: string; size?: number }) {
  const r = size / 2;
  const common = { fill: color, stroke: "var(--surface)", strokeWidth: 2 };
  if (shape === "square") return <rect x={x - r} y={y - r} width={size} height={size} rx={1.5} {...common} />;
  if (shape === "diamond")
    return <path d={`M${x} ${y - r - 1}L${x + r + 1} ${y}L${x} ${y + r + 1}L${x - r - 1} ${y}Z`} {...common} />;
  return <circle cx={x} cy={y} r={r} {...common} />;
}

function LegendSwatch({ index }: { index: number }) {
  return (
    <svg width="22" height="12" viewBox="0 0 22 12" aria-hidden="true" className="shrink-0">
      <line x1="1" y1="6" x2="21" y2="6" stroke={SLOT_VARS[index]} strokeWidth="2" strokeLinecap="round" />
      <Marker shape={SHAPES[index]} x={11} y={6} color={SLOT_VARS[index]} />
    </svg>
  );
}

const W = 360;
const H = 236;
const M = { top: 14, right: 14, bottom: 44, left: 38 };

function Panel({ data, panel }: { data: ResultsChartData; panel: ResultsChartData["panels"][number] }) {
  const [active, setActive] = useState<number | null>(null);
  const plotW = W - M.left - M.right;
  const plotH = H - M.top - M.bottom;
  const n = data.xLabels.length;
  const step = plotW / (n - 1);
  const x = (i: number) => M.left + i * step;
  const y = (v: number) => M.top + plotH - ((v - data.yMin) / (data.yMax - data.yMin)) * plotH;

  return (
    <figure className="relative rounded-lg border bg-background p-3 sm:p-4">
      <figcaption className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
        <span className="font-medium">{panel.title}</span>
        {panel.chanceNote && <span className="text-muted-foreground">{panel.chanceNote}</span>}
      </figcaption>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label={`${panel.title}: top-1 accuracy by ${data.xTitle}. ${data.series
          .map((s, si) => `${s}: ${panel.values[si].map((v, xi) => `${data.xLabels[xi]} ${v}%`).join(", ")}`)
          .join(". ")}.`}
        onMouseLeave={() => setActive(null)}
      >
        {/* grid + y axis */}
        {data.yTicks.map((t) => (
          <g key={t}>
            <line x1={M.left} x2={W - M.right} y1={y(t)} y2={y(t)} stroke="var(--grid)" strokeWidth="1" />
            <text x={M.left - 8} y={y(t)} dy="0.32em" textAnchor="end" className="fill-muted-foreground text-[12px] tabular-nums">
              {t}%
            </text>
          </g>
        ))}
        <line x1={M.left} x2={W - M.right} y1={y(data.yMin)} y2={y(data.yMin)} stroke="var(--axis)" strokeWidth="1" />

        {/* x ticks */}
        {data.xLabels.map((l, i) => (
          <text key={l} x={x(i)} y={H - M.bottom + 16} textAnchor="middle" className="fill-muted-foreground text-[12px]">
            {l}
          </text>
        ))}
        <text x={M.left + plotW / 2} y={H - 6} textAnchor="middle" className="fill-muted-foreground text-[12px]">
          {data.xTitle}
        </text>

        {/* zero-shot reference */}
        {panel.reference && (
          <g>
            <line
              x1={M.left}
              x2={W - M.right}
              y1={y(panel.reference.value)}
              y2={y(panel.reference.value)}
              stroke="var(--axis)"
              strokeWidth="1.5"
              strokeDasharray="5 4"
            />
            <text x={W - M.right} y={y(panel.reference.value) + 13} textAnchor="end" className="fill-muted-foreground text-[11.5px]">
              {panel.reference.label} {panel.reference.value}%
            </text>
          </g>
        )}

        {/* crosshair */}
        {active !== null && (
          <line x1={x(active)} x2={x(active)} y1={M.top} y2={M.top + plotH} stroke="var(--axis)" strokeWidth="1" />
        )}

        {/* series */}
        {panel.values.map((vals, si) => (
          <g key={data.series[si]}>
            <polyline
              points={vals.map((v, i) => `${x(i)},${y(v)}`).join(" ")}
              fill="none"
              stroke={SLOT_VARS[si]}
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {vals.map((v, i) => (
              <Marker key={i} shape={SHAPES[si]} x={x(i)} y={y(v)} color={SLOT_VARS[si]} size={active === i ? 10 : 8} />
            ))}
          </g>
        ))}

        {/* hit targets: one column per budget, wider than the marks */}
        {data.xLabels.map((l, i) => (
          <rect
            key={l}
            x={x(i) - step / 2}
            y={M.top}
            width={step}
            height={plotH}
            fill="transparent"
            tabIndex={0}
            aria-label={`${l}: ${data.series.map((s, si) => `${s} ${panel.values[si][i]}%`).join(", ")}`}
            className="cursor-crosshair outline-none"
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
          />
        ))}
      </svg>

      {active !== null && (
        <div
          className="pointer-events-none absolute z-10 min-w-36 rounded-md border bg-popover px-3 py-2 text-xs shadow-md"
          style={{
            top: "2.75rem",
            left: `${((x(active) / W) * 100).toFixed(1)}%`,
            transform: active >= n - 2 ? "translateX(calc(-100% - 10px))" : "translateX(10px)",
          }}
          role="status"
        >
          <p className="mb-1 font-medium">{data.xLabels[active]} {active === 0 ? "" : "labels per class"}</p>
          <ul className="space-y-0.5">
            {data.series
              .map((s, si) => ({ s, si, v: panel.values[si][active] }))
              .sort((a, b) => b.v - a.v)
              .map(({ s, si, v }) => (
                <li key={s} className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <LegendSwatch index={si} /> {s}
                  </span>
                  <span className="tabular-nums">{v.toFixed(2)}%</span>
                </li>
              ))}
          </ul>
        </div>
      )}
    </figure>
  );
}

export function ResultsChart({ data }: { data: ResultsChartData }) {
  return (
    <section
      className="mt-12 [--axis:#c2c2c2] [--grid:#e4e1dc] [--s1:#257de0] [--s2:#f47230] [--s3:#00b894] [--surface:hsl(var(--background))] dark:[--axis:#474747] dark:[--grid:#262626] dark:[--s1:#338ced] dark:[--s2:#e76624] dark:[--s3:#00a888]"
    >
      <h2 className="text-2xl font-semibold">{data.heading}</h2>
      {data.intro && <p className="mt-2 max-w-3xl text-muted-foreground">{data.intro}</p>}
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground" aria-label="Legend">
        {data.series.map((s, i) => (
          <li key={s} className="flex items-center gap-2">
            <LegendSwatch index={i} /> {s}
          </li>
        ))}
        <li className="flex items-center gap-2">
          <svg width="22" height="12" viewBox="0 0 22 12" aria-hidden="true">
            <line x1="1" y1="6" x2="21" y2="6" stroke="var(--axis)" strokeWidth="1.5" strokeDasharray="5 4" />
          </svg>
          Zero-shot CLIP (text prompts)
        </li>
      </ul>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {data.panels.map((p) => (
          <Panel key={p.title} data={data} panel={p} />
        ))}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">{data.caption}</p>
    </section>
  );
}
