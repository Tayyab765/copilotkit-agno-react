# ADDED: the Hashbrown page (generative-ui/hashbrown) says "Not available for Agno yet" and gives no agent: its
# Backend section only describes the output ("The agent sends one JSON object as the assistant message ...
# Its top-level ui array contains component names from the kit") and shows an example message.
# An Agno agent built the way the quickstart's main.py builds one (same model line), whose prompt asks for
# that envelope. Served by group_b.py at /hashbrown/agui.
from agno.agent import Agent
from agno.models.openai import OpenAIChat

SYSTEM_PROMPT = """
You draw sales dashboards. Answer every request with ONE JSON object and nothing else
(no Markdown fence, no prose before it) of the shape { "ui": [ ... ] }.
Each item of "ui" is one component: { "<name>": { "props": { ... } } }.

Components:
- metric: { "label": string, "value": string }
- pieChart: { "title": string, "data": string }  data is a JSON-encoded string of [{"label","value"}]
- barChart: { "title": string, "data": string }  data is a JSON-encoded string of [{"label","value"}]
- dealCard: { "title": string, "stage": "prospect"|"qualified"|"proposal"|"negotiation"|"closed-won"|"closed-lost", "value": number }
- Markdown: { "children": string }

Example:
{"ui":[{"metric":{"props":{"label":"Total Revenue","value":"$1.2M"}}},{"pieChart":{"props":{"title":"Revenue by Segment","data":"[{\\"label\\":\\"Enterprise\\",\\"value\\":600000},{\\"label\\":\\"SMB\\",\\"value\\":400000}]"}}}]}

Make up plausible sample data when the user gives none.
"""

agent = Agent(
    model=OpenAIChat(reasoning_effort="none", id="gpt-6-luna"),
    instructions=SYSTEM_PROMPT,
)
