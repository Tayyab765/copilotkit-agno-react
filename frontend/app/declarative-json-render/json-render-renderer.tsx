// Doc: https://docs.copilotkit.ai/agno/generative-ui/json-render ("Frontend" step 2,
// json-render-renderer.tsx (excerpt)), verbatim. ADDED: imports and parseSpec, which the excerpt never shows.
"use client";

import { useMemo } from "react"; // ADDED: imports the excerpt leaves out
import {
  CopilotChatAssistantMessage,
  type CopilotChatAssistantMessageProps,
} from "@copilotkit/react-core/v2";
import { JSONUIProvider, Renderer } from "@json-render/react";
import { registry } from "./registry";

export function JsonRenderAssistantMessage(
  props: CopilotChatAssistantMessageProps,
) {
  const content =
    typeof props.message.content === "string" ? props.message.content : "";
  const spec = useMemo(() => parseSpec(content), [content]);

  if (!spec) return <CopilotChatAssistantMessage {...props} />;

  return (
    <JSONUIProvider registry={registry}>
      <Renderer
        spec={spec as unknown as Parameters<typeof Renderer>[0]["spec"]}
        registry={registry}
      />
    </JSONUIProvider>
  );
}

// ADDED: parseSpec is used but never shown. "The demo's parseSpec allowlists component types and checks the
// basic object shape"; it "tolerates a prose preamble or code fence around the JSON". A minimal version.
const ALLOWED_TYPES = new Set(["MetricCard", "BarChart"]);

function parseSpec(raw: string): { root: string; elements: Record<string, unknown> } | null {
  if (!raw?.trim()) return null;
  const fence = /```(?:json)?\s*([\s\S]*?)```/i.exec(raw);
  const text = (fence ? fence[1] : raw).trim();
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end <= start) return null;
  try {
    const parsed = JSON.parse(text.slice(start, end + 1));
    if (typeof parsed?.root !== "string" || typeof parsed?.elements !== "object") return null;
    if (!(parsed.root in parsed.elements)) return null;
    for (const el of Object.values(parsed.elements) as { type?: string }[]) {
      if (!el || typeof el.type !== "string" || !ALLOWED_TYPES.has(el.type)) return null;
    }
    return parsed;
  } catch {
    return null;
  }
}
