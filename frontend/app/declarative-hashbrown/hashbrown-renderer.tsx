// ADDED: https://docs.copilotkit.ai/agno/generative-ui/hashbrown never shows HashBrownDashboard,
// HashBrownRenderMessage or the UI kit ("The UI kit exposes metric, pieChart, barChart, dealCard, and Markdown
// with their prop schemas"). A minimal kit with those components; the render lines are the page's
// hashbrown-renderer.tsx (excerpt), verbatim.
"use client";

import React, { createContext, useContext } from "react";
import { s } from "@hashbrownai/core";
import { exposeComponent, exposeMarkdown, useUiKit, useJsonParser } from "@hashbrownai/react";

type Slice = { label: string; value: number };

// "Chart data is a JSON-encoded string. The chart wrappers parse it before they pass an array to the chart components."
function parseData(data: string): Slice[] {
  try {
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div data-testid="metric-card" className="rounded-lg border p-4 my-1">
      <p className="text-xs uppercase opacity-70">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}

function Chart({ title, data, kind }: { title: string; data: string; kind: string }) {
  const rows = parseData(data);
  const total = rows.reduce((sum, r) => sum + (r.value ?? 0), 0) || 1;
  return (
    <div data-testid={`${kind}-chart`} className="rounded-lg border p-4 my-1">
      <h4 className="font-semibold">{title}</h4>
      {rows.map((r) => (
        <div key={r.label} className="flex items-center gap-2 text-sm">
          <span className="w-28 truncate">{r.label}</span>
          <div className="h-3 rounded bg-blue-500" style={{ width: `${(r.value / total) * 100}%` }} />
          <span>{r.value}</span>
        </div>
      ))}
    </div>
  );
}
const PieChart = ({ title, data }: { title: string; data: string }) => <Chart title={title} data={data} kind="pie" />;
const BarChart = ({ title, data }: { title: string; data: string }) => <Chart title={title} data={data} kind="bar" />;

function DealCard({ title, stage, value }: { title: string; stage: string; value: number }) {
  return (
    <div data-testid="deal-card" className="rounded-lg border p-4 my-1">
      <h4 className="font-semibold">{title}</h4>
      <span className="text-xs rounded-full border px-2">{stage}</span> <b>${(value ?? 0).toLocaleString()}</b>
    </div>
  );
}

function useDashboardKit() {
  return useUiKit({
    components: [
      exposeMarkdown(),
      exposeComponent(Metric, {
        name: "metric",
        description: "A KPI metric card",
        props: { label: s.string("The metric label"), value: s.string("The formatted value") },
      }),
      exposeComponent(PieChart, {
        name: "pieChart",
        description: "A pie chart; data is a JSON-encoded string of [{label, value}]",
        props: { title: s.string("Chart title"), data: s.string("JSON array of {label, value}") },
      }),
      exposeComponent(BarChart, {
        name: "barChart",
        description: "A bar chart; data is a JSON-encoded string of [{label, value}]",
        props: { title: s.string("Chart title"), data: s.string("JSON array of {label, value}") },
      }),
      exposeComponent(DealCard, {
        name: "dealCard",
        description: "A sales deal card",
        props: {
          title: s.string("Deal title"),
          stage: s.enumeration("Pipeline stage", ["prospect", "qualified", "proposal", "negotiation", "closed-won", "closed-lost"]),
          value: s.number("Deal value in dollars"),
        },
      }),
    ],
  });
}

type Kit = ReturnType<typeof useDashboardKit>;
const KitContext = createContext<Kit | null>(null);

// "Wrap the chat in HashBrownDashboard. That provider creates the UI kit once and shares it with the
// assistant-message renderer."
export function HashBrownDashboard({ children }: { children?: React.ReactNode }) {
  const kit = useDashboardKit();
  return <KitContext.Provider value={kit}>{children}</KitContext.Provider>;
}

function AssistantContent({ content, kit }: { content: string; kit: Kit }) {
  // Doc excerpt (hashbrown-renderer.tsx), verbatim:
  const { value } = useJsonParser(content, kit.schema);
  if (!value) return null;
  return <div>{kit.render(value)}</div>;
}

export function HashBrownRenderMessage({ message }: { message: { role: string; content?: string } }) {
  const kit = useContext(KitContext);
  if (!kit || message.role !== "assistant") return null;
  return <AssistantContent content={message.content ?? ""} kit={kit} />;
}
