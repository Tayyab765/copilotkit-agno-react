# CHANGED: group B (generative UI) page agents on port 8183 (start-all.sh). No doc page shows how several
# page agents are served side by side: one AgentOS app with one AGUI interface per agent name, at
# /<name>/agui (see _mount.py). The frontend registers the same names in frontend/harness/agents-b.ts
# and in the pages' own api routes (copilotkit-ogui, -mcp-apps, -a2ui-fixed-schema, -declarative-gen-ui).
from agno.os import AgentOS

from _mount import Group

g = Group("group_b")
# Components as Tools: the served copy has one FIX line (reasoning_effort); verbatim agent: chart_agent.py
g.mount("gen-ui-tool-based", "pages/tool-based/chart_agent_fix.py")
# Tool Call Rendering: the page's src/agents/main.py (excerpt + ADDED Agent), all three variants
g.mount(
    ["tool-rendering", "tool-rendering-default-catchall", "tool-rendering-custom-catchall"],
    "pages/tool-rendering/main.py",
)
# Code-tab agents, at the paths their Code-tab route.ts files call (`${AGENT_URL}/<name>/agui`)
g.mount("a2ui-fixed-schema", "pages/a2ui-fixed/a2ui_fixed_agent.py")
# Dynamic Schema: the Code tab agent (a2ui_dynamic_agent.py) fails to import as published (FINDINGS #1);
# the served copy is written from the page's "The A2UI agent tool" and "Agent setup" instructions
g.mount("declarative-gen-ui", "pages/a2ui-dynamic/a2ui_dynamic_agent_fix.py")
g.mount("mcp-apps", "pages/mcp-apps/mcp_apps_agent.py")
# ADDED: JSON Render and Hashbrown say "Not available for Agno yet" and give no agent; quickstart-pattern agents
g.mount("json-render", "pages/json-render/json_render_agent.py")
g.mount("hashbrown", "pages/hashbrown/hashbrown_agent.py")
# ADDED: the Open Generative UI route calls a "no-tools agent at /open-gen-ui/agui (see agent_server.py)"
# that the page never shows; stand-in agent. Components and surfaces: provider names no agent ("default").
g.mount(["open-gen-ui", "default"], "standin.py")

agent_os = AgentOS(agents=g.agents, interfaces=g.interfaces)
app = agent_os.get_app()

if __name__ == "__main__":
    agent_os.serve(app="group_b:app", port=8183)
