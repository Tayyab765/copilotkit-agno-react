// ADDED: registry.tsx is never shown on https://docs.copilotkit.ai/agno/generative-ui/json-render
// ("registry.tsx uses defineRegistry(catalog, ...) to bind those names to React components"). Minimal
// components for the two catalog types.
import { defineRegistry } from "@json-render/react";
import { catalog } from "./catalog";

type Point = { label: string; value: number };

export const { registry } = defineRegistry(catalog, {
  components: {
    MetricCard: ({ props, children }) => {
      const p = props as { label: string; value: string; trend: string | null };
      return (
        <div data-testid="metric-card" className="rounded-lg border p-4 flex flex-col gap-3">
          <div>
            <p className="text-xs uppercase opacity-70">{p.label}</p>
            <p className="text-2xl font-bold">{p.value}</p>
            {p.trend ? <p className="text-sm">{p.trend}</p> : null}
          </div>
          {children}
        </div>
      );
    },
    BarChart: ({ props }) => {
      const p = props as { title: string; description: string | null; data: Point[] };
      const max = Math.max(1, ...(p.data ?? []).map((d) => d.value));
      return (
        <div data-testid="bar-chart" className="rounded-lg border p-4">
          <h4 className="font-semibold">{p.title}</h4>
          {(p.data ?? []).map((d) => (
            <div key={d.label} className="flex items-center gap-2 text-sm">
              <span className="w-28 truncate">{d.label}</span>
              <div className="h-3 rounded bg-blue-500" style={{ width: `${(d.value / max) * 100}%` }} />
            </div>
          ))}
        </div>
      );
    },
  },
});
