# Findings: CopilotKit docs, Agno + React

Open doc defects for https://docs.copilotkit.ai/agno (React pages), found by following each page verbatim in this harness. Statuses are not probed yet (`"probed": false` in `assignment.json`).

Stack: `@copilotkit/react-core` 1.90.0, `@copilotkit/react-ui` 1.90.0, `@copilotkit/runtime` 1.90.0, `@ag-ui/agno` 0.0.6, `@ag-ui/client` 1.0.5, Next.js 16.4.5, React 19.3.0 · `agno`, `ag-ui-protocol`, FastAPI, uvicorn as locked in `backend/uv.lock` · Node 26.7.0, npm 11, Python 3.13 · Microsoft Windows 11 Pro · docs snapshot 2026-11-30. CI installs npm `latest` CopilotKit / AG-UI each run (`VERSIONS.md`).

## Dev blockers

### [Dynamic Schema A2UI](https://docs.copilotkit.ai/agno/generative-ui/a2ui/dynamic-schema)

**#1** The agent and the page import modules that the page never shows, and the agent step is LangGraph code.
- **Doc:** the Code tab's `page.tsx` has `import { Chat } from "./chat";`, `renderers.tsx` imports `../_components/card`, `../_components/badge` and `../_components/button`, and `a2ui_dynamic_agent.py` imports `from _shared.a2ui_sales import (...)`, `from agents._header_forwarding import get_forwarded_headers` and `from tools import (RENDER_A2UI_TOOL_SCHEMA, build_a2ui_operations_from_tool_call)`. The A2UI tool step shows only `from ag_ui_langgraph import get_a2ui_tools`.
- **Result:** the frontend runs only with the missing `chat.tsx` and `_components/*` added by hand. The Code tab's agent fails on import: `ModuleNotFoundError: No module named '_shared'`, so its endpoint returns 404. For non-LangChain agents the page only says to "define a `generate_a2ui` tool that calls a second model and returns an `a2ui_operations` container" and links a TypeScript example.
- **Confirmed by harness:** an Agno agent written from that sentence (`backend/pages/a2ui-dynamic/a2ui_dynamic_agent_fix.py`, the one served) runs and returns valid operations; the page then stops at #5.

**#5** Every surface crashes in the renderer, because the page's catalog definitions use Zod 4 and the A2UI packages use Zod 3.
- **Doc:** `definitions.ts` has `import { z } from "zod";`. The page names no Zod version; a plain install gives Zod 4 (4.6.7).
- **Error:** `A2UI render error: Cannot read properties of undefined (reading 'map')`, thrown in `PayloadValidator.validateComponent` (`@a2ui/web_core` 0.15.0), on all four prompts tried (`@copilotkit/a2ui-renderer` 1.93.1, which depends on `zod` `^3.25.75`). The agent also receives `{}` as the schema of every custom component.
- **Confirmed by harness:** with `import { z } from "zod/v3";` (test only, reverted) the same agent's surfaces render on all four prompts.

### [A2UI: advanced](https://docs.copilotkit.ai/agno/generative-ui/a2ui/advanced)

**#2** The custom progress renderer can't be seen working, because it only shows during Dynamic Schema generation.
- **Doc:** "When using Dynamic Schema A2UI, a secondary LLM generates the UI schema and data. This takes a few seconds. During that time, CopilotKit shows a built-in progress indicator." and "Ask the agent for a sales dashboard. Your loader shows while the surface builds".
- **Result:** the Dynamic Schema agent can't run as published (#1), so the loader never shows. Linked from the A2UI pages (in-content).

### [Shared State](https://docs.copilotkit.ai/agno/shared-state)

**#3** The page gives no Agno agent at all, so the agent can neither read nor write the shared state.
- **Doc:** "Any time the agent mutates its state, for example via a tool call, the hook fires", and the page's code comment says "`PreferencesInjectorMiddleware` reads this back out of state and adds it to the system prompt". The streaming section says "Not available for Agno yet."
- **Result:** no state-writing tool, no `set_notes`, no middleware is shown for Agno. The Code tab's route says stock Agno AGUI "does NOT emit state events". The frontend renders, the agent never sees or changes its state. Making it work needs guesswork.

### [Render agent state in your app](https://docs.copilotkit.ai/agno/shared-state/rendering-in-app)

**#4** The canvas renders, but the agent never sees or changes its state.
- **Doc:** "Every time the agent mutates its state, whether from a tool call, node transition, or streamed update, `useAgent` re-renders this component" and "If the backend owns the initial state, define it in the shared-state setup for that framework."
- **Result:** the Agno shared-state setup it points to has no agent code (#3). The doc's provider names no agent, so `useAgent()` asks for `default`; the harness copy (`shared-state/rendering-in-app/harness`) names the quickstart agent.

## Minor notes

- Quickstart: `uv add agno fastapi uvicorn openai ag-ui-protocol` leaves out `python-multipart`, which AgentOS needs to start; `sqlalchemy` 2.1 no longer pulls `greenlet`, which `agno.db.sqlite` needs (both added in `backend/pyproject.toml`).
- Quickstart: `main.py` hardcodes `port=8000` and the runtime route hardcodes `http://localhost:8000/agui`, with no override.
- Page agents in the Code tab (reasoning, tool rendering, fixed schema, MCP Apps, sub-agents) call `load_dotenv`, but no install step names `python-dotenv`.
- Frontend Tools / Components as Tools: `SYSTEM_PROMPT` is never defined, `db` is used before the snippet that defines it, and the model line has no `reasoning_effort="none"`, which gpt-6-luna needs for tool calls (added as a `CHANGED:` line; the verbatim copy stays in `backend/pages/tool-based/chart_agent.py`). Frontend Tools' agent declares `render_bar_chart` while its page registers `change_background`.
- Tool Call Rendering: the `main.py` snippet is an excerpt; it imports a `tools` package the page shows only in part and never builds the `Agent` (added).
- Fixed Schema A2UI: `page.tsx` and `renderers.tsx` import `./chat` and `../_components/*`, which the page never shows (added).
- Open Generative UI: the route calls a no-tools agent at `/open-gen-ui/agui` ("see `agent_server.py`"), which is never shown (stand-in agent).
- MCP Apps: the agent server that mounts `mcp_apps_agent.py` is never shown.
- Reasoning / Reasoning Messages: `reasoning_agent.py` says reasoning events come from a custom handler in an `agent_server.py` the page never shows.
- Reasoning / Reasoning Messages: the Code tab's `reasoning_agent.py` passes `reasoning=False` to `Agent(...)`; with today's `agno` (3.x, what `uv add agno` installs) the agent fails on import: `TypeError: Agent.__init__() got an unexpected keyword argument 'reasoning'`. False is the default, so the line is dropped in the served copy (`reasoning_agent_fix.py`, `CHANGED:` line); the verbatim file stays next to it.
- Chat, sidebar, popup, CSS, slots, headless UI, multimodal, voice, threads, governed actions, WebMCP, agent read-only context: the pages show only frontend code; their Code tab shows the showcase's sales agent, which imports a `tools` package never shown (stand-in: the quickstart agent plus a `db`).
- Human-in-the-Loop: the agent declares `offerOptions`, the page's frontend registers `book_call`; the page itself says Agno's AG-UI interface does not forward frontend tool definitions to the model.
- Sub-agents: neither snippet shows the supervisor `agent`; the Code tab's `subagents.py` has it.
- Surfaces: the featured products surface sometimes shows empty products or $0. Adopt from A2UI: the card sometimes shows "Part of this UI couldn't be shown".
- Components and surfaces: `maplibre-gl` has to be installed by hand; the page calls it optional.
- Chat controls: `analytics` is never defined. Headless Threads: `agent` and `verifyAppSession` are never defined. WebMCP: `searchOrders` is never defined.
- Standard catalog: the component links under `generative-ui/components/standard-catalog/*` are dead on the `.md` export.
- Next.js dev "N Issues" badge (`CopilotKitProvider`'s `Date.now()` under `cacheComponents`) is hidden in `next.config.ts`.
- Open, close, and feedback: `<CopilotSidebar defaultOpen={false} />` does not stay closed: the sidebar renders closed, then opens itself about 1 s after load (two probes, `@copilotkit/react-core` 1.93.0). The page's controlled `open` / `onOpenChange` keeps it closed, and the open/close buttons and thumbs feedback work.
- JSON Render / Hashbrown: "Not available for Agno yet"; the frontend excerpts are framework-neutral and work, but `catalog.ts`, `registry.tsx`, `parseSpec`, `HashBrownDashboard`, the UI kit and an Agno agent are never shown (all `ADDED:`; the agents are quickstart-pattern Agno agents prompted for the documented output).

## Build-only

- Not type-checked yet (no local install in this build).
