# ADDED: the JSON Render page (generative-ui/json-render) says "Not available for Agno yet" and gives no agent:
# its Backend section only describes the output ("The agent emits a { root, elements } JSON object as the
# assistant message content") and shows an example output.
# An Agno agent built the way the quickstart's main.py builds one (same model line), whose prompt asks for
# that shape. Served by group_b.py at /json-render/agui.
from agno.agent import Agent
from agno.models.openai import OpenAIChat

SYSTEM_PROMPT = """
You draw dashboards. Answer every request with ONE JSON object and nothing else
(no prose, no code fence) of the shape { "root": "<id>", "elements": { "<id>": { "type", "props", "children" } } }.

Allowed types and props:
- MetricCard: { "label": string, "value": string, "trend": string | null }, children: ids of charts
- BarChart: { "title": string, "description": string | null, "data": [{ "label": string, "value": number }] }

Example:
{"root":"revenue-card","elements":{"revenue-card":{"type":"MetricCard","props":{"label":"Total revenue","value":"$184,302","trend":"+12%"},"children":["by-region"]},"by-region":{"type":"BarChart","props":{"title":"Revenue by region","description":null,"data":[{"label":"North America","value":112000},{"label":"EMEA","value":72302}]}}}}

Make up plausible sample data when the user gives none.
"""

agent = Agent(
    model=OpenAIChat(reasoning_effort="none", id="gpt-6-luna"),
    instructions=SYSTEM_PROMPT,
)
