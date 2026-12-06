import { Check, X } from "lucide-react";
import type { CaseStudy } from "@/lib/projects";

type Scoreboard = NonNullable<CaseStudy["scoreboard"]>;

const pct = (chance: number) => `${Math.round(chance * 100)}%`;

export function RaceScoreboard({ scoreboard }: { scoreboard: Scoreboard }) {
  const { heading, intro, races, totals } = scoreboard;

  return (
    <section aria-labelledby="scoreboard-heading" className="mt-12">
      <h2 id="scoreboard-heading" className="text-2xl font-semibold">
        {heading}
      </h2>
      {intro && <p className="mt-2 max-w-3xl text-muted-foreground">{intro}</p>}

      <div className="mt-6 overflow-hidden rounded-lg border bg-card">
        <ol className="divide-y">
          {races.map((r) => (
            <li key={r.race} className="reveal px-4 py-4 sm:px-5">
              <div className={`grid gap-x-6 gap-y-3 md:grid-cols-[9rem_1fr_auto] md:items-center ${r.counted ? "" : "opacity-60"}`}>
                <div className="flex items-baseline justify-between gap-3 md:block">
                  <div>
                    <p className="font-semibold">{r.race}</p>
                    <p className="text-sm text-muted-foreground">{r.date}</p>
                  </div>
                  {!r.counted && (
                    <span className="mt-1 inline-block rounded-full border px-2 py-0.5 text-xs text-muted-foreground">
                      Not counted
                    </span>
                  )}
                </div>

                <div className="min-w-0">
                  <ul className="flex flex-wrap gap-2" aria-label="Predicted podium">
                    {r.predicted.map((p) => {
                      const Icon = p.hit ? Check : X;
                      return (
                        <li
                          key={p.driver}
                          aria-label={`${p.driver}, ${pct(p.chance)}, ${p.hit ? "made" : "missed"} the podium`}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm ${
                            p.hit
                              ? "border-primary bg-primary font-medium text-primary-foreground"
                              : "border-border text-muted-foreground"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span aria-hidden="true">{p.driver}</span>
                          <span aria-hidden="true" className="text-xs tabular-nums opacity-80">
                            {pct(p.chance)}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                  <p className="mt-2 text-sm text-muted-foreground">
                    <span className="font-medium">Actual:</span> {r.actual.join(", ")}
                  </p>
                </div>

                <p className="flex items-baseline gap-3 md:flex-col md:items-end md:gap-0 md:text-right">
                  <span className="text-3xl font-semibold tabular-nums tracking-tight">
                    <span className="sr-only">Model </span>
                    {r.score}/3
                  </span>
                  <span className="text-sm tabular-nums text-muted-foreground">Grid {r.baseline}/3</span>
                </p>
              </div>
              {r.note && <p className="mt-3 max-w-3xl text-sm text-muted-foreground">{r.note}</p>}
            </li>
          ))}
        </ol>

        <div className="border-t bg-secondary/40 px-4 py-4 sm:px-5">
          <p className="font-semibold">
            {totals.label}: Model {totals.model} <span aria-hidden="true">·</span> Top 3 on grid {totals.baseline}
          </p>
          {totals.note && <p className="mt-1 max-w-3xl text-sm text-muted-foreground">{totals.note}</p>}
        </div>
      </div>
    </section>
  );
}
