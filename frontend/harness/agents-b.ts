// CHANGED: agent names the group B (generative UI) pages use but no doc step registers. backend/group_b.py
// on 8183 serves each name at /<name>/agui (one AGUI interface per name, as the Agno Code-tab routes do).
import { HttpAgent } from "@ag-ui/client";

const B = "http://localhost:8183"; // CHANGED: group B backend (never 8000)
const at = (name: string) => new HttpAgent({ url: `${B}/${name}/agui` });

export const harnessAgents: Record<string, HttpAgent> = {
  "gen-ui-tool-based": at("gen-ui-tool-based"), // generative-ui/tool-based
  "tool-rendering": at("tool-rendering"), // generative-ui/tool-rendering (per-tool)
  "tool-rendering-default-catchall": at("tool-rendering-default-catchall"), // same page, default catch-all
  "tool-rendering-custom-catchall": at("tool-rendering-custom-catchall"), // same page, custom catch-all
  "json-render": at("json-render"), // generative-ui/json-render
  hashbrown: at("hashbrown"), // generative-ui/hashbrown
  default: at("default"), // generative-ui/components: the doc's provider and <CopilotChat /> name no agent
};
