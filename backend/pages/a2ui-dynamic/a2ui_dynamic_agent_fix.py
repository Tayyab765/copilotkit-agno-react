# Doc: generative-ui/a2ui/dynamic-schema. This copy is the one served; the Code tab's own agent (a2ui_dynamic_agent.py,
# verbatim) imports modules the page never shows and can't start (FINDINGS #1).
# ADDED: agent written from the page's instructions:
#   "The A2UI agent tool": "With other agents, define a `generate_a2ui` tool that calls a second model and returns an
#   `a2ui_operations` container", ported from the Built-in Agent example it links (showcase/integrations/built-in-agent/
#   src/lib/factory/a2ui-factory.ts).
#   "Agent setup": "Tell the model in its instructions when to call `generate_a2ui`".
import json

import openai
from agno.agent import Agent
from agno.models.openai import OpenAIChat
from agno.run import RunContext

CATALOG_ID = "declarative-gen-ui-catalog"  # the catalogId passed to createCatalog

SYSTEM_PROMPT = (
    "You are a sales analytics assistant. For any answer that needs a dashboard, a card layout, or a chart, call "
    "`generate_a2ui` exactly once, with a `brief` summarising what the UI should communicate. "
    "Keep chat replies to one short sentence; let the UI do the talking."
)

DESIGNER_PROMPT = """You are an A2UI v0.9 component designer. Output ONLY a single JSON object with this shape:
{"surfaceId": string, "components": [ ... ], "data": {}}

- "components" is a flat array. Each component has a unique "id", a "component" name, and its props as top-level keys.
- Use ONLY components from the registered catalog below plus the basic layout primitives Row, Column and Text.
- Exactly ONE component has the id "root"; every other component is reachable from it. No component references itself.
- Row and Column take "children" (an array of ids). Card takes a single "child" id.
- Pass every prop as an inline literal value. Never use a {"path": "..."} object. Keep "data" as {}."""


def generate_a2ui(run_context: RunContext, brief: str) -> str:
    """Generate dynamic A2UI components. A second model designs the UI schema and data.

    Args:
        brief (str): A short description of what the UI should communicate.
    """
    # Agno's AGUI interface puts the frontend context (catalog schema, app context) in the run's dependencies.
    context = "\n\n".join(f"{k}:\n{v}" for k, v in (run_context.dependencies or {}).items())
    response = openai.OpenAI().chat.completions.create(
        model="gpt-6-luna",
        reasoning_effort="none",
        response_format={"type": "json_object"},
        messages=[
            {"role": "system", "content": f"{DESIGNER_PROMPT}\n\nRegistered catalog and app context:\n{context}"},
            {"role": "user", "content": brief},
        ],
    )
    surface = json.loads(response.choices[0].message.content or "{}")
    components = surface.get("components") or []
    if not any(c.get("id") == "root" for c in components):
        return json.dumps({"error": 'The second model returned no component with id "root".'})

    surface_id = surface.get("surfaceId") or "dynamic-surface"
    operations = [
        {"version": "v0.9", "createSurface": {"surfaceId": surface_id, "catalogId": CATALOG_ID}},
        {"version": "v0.9", "updateComponents": {"surfaceId": surface_id, "components": components}},
    ]
    if surface.get("data"):
        operations.append(
            {"version": "v0.9", "updateDataModel": {"surfaceId": surface_id, "path": "/", "value": surface["data"]}}
        )
    return json.dumps({"a2ui_operations": operations})


agent = Agent(
    model=OpenAIChat(reasoning_effort="none", id="gpt-6-luna", timeout=120),
    tools=[generate_a2ui],
    tool_call_limit=4,
    instructions=SYSTEM_PROMPT,
)
