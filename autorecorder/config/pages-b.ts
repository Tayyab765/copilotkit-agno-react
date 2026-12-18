/**
 * Group B pages (generative UI) of docs.copilotkit.ai/agno.
 * Page agents: backend/group_b.py on 8183, registered in frontend/harness/agents-b.ts.
 */
export const PAGES_B = [
  {
    id: 'tool-rendering', name: 'Generative UI - Tool Rendering (per-tool)', videoName: 'ToolRendering',
    docPath: 'generative-ui/tool-rendering', route: 'tool-rendering',
    ideFile: 'frontend/app/tool-rendering/page.tsx', startLine: 70, endLine: 130,
    extraTabs: [{ filePath: 'backend/pages/tool-rendering/main.py', startLine: 1, endLine: 45 }],
    prompt: "What's the weather in San Francisco?",
  },
  {
    id: 'tool-rendering-default', name: 'Generative UI - Tool Rendering (default catch-all)', videoName: 'ToolRenderingDefault',
    docPath: 'generative-ui/tool-rendering', route: 'tool-rendering-default-catchall',
    ideFile: 'frontend/app/tool-rendering-default-catchall/page.tsx', startLine: 40, endLine: 59,
    prompt: "What's the weather in Tokyo?", // the page's agent has only get_weather
  },
  {
    id: 'tool-rendering-custom', name: 'Generative UI - Tool Rendering (custom catch-all)', videoName: 'ToolRenderingCustom',
    docPath: 'generative-ui/tool-rendering', route: 'tool-rendering-custom-catchall',
    ideFile: 'frontend/app/tool-rendering-custom-catchall/page.tsx', startLine: 38, endLine: 66,
    prompt: "What's the weather in Paris?", // the page's agent has only get_weather
  },
  {
    id: 'components', name: 'Generative UI - Components and surfaces (step 3 only)', videoName: 'Components',
    docPath: 'generative-ui/components', route: 'generative-ui/components',
    ideFile: 'frontend/app/generative-ui/components/providers.tsx', startLine: 1, endLine: 14,
    extraTabs: [{ filePath: 'frontend/app/generative-ui/components/page.tsx', startLine: 1, endLine: 7 }],
    prompt: 'Show a card with a bar chart of plan prices: Starter 10, Team 30, Enterprise 99, and a Buy button.',
    prompts: ['Show a card with a bar chart of plan prices: Starter 10, Team 30, Enterprise 99, and a Buy button.', 'Show a card with a bar chart of subscription prices: Basic 15, Pro 45, Premium 120, and a Subscribe button.'], // [1]: asked only when the first renders nothing
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'mcp-apps', name: 'Generative UI - MCP Apps', videoName: 'McpApps',
    docPath: 'generative-ui/mcp-apps', route: 'mcp-apps',
    ideFile: 'frontend/app/api/copilotkit-mcp-apps/[[...slug]]/route.ts', startLine: 1, endLine: 70,
    extraTabs: [{ filePath: 'backend/pages/mcp-apps/mcp_apps_agent.py', startLine: 1, endLine: 36 }],
    prompt: 'Use Excalidraw to draw a simple flowchart with three steps.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'open-generative-ui', name: 'Generative UI - Open Generative UI', videoName: 'OpenGenerativeUI',
    docPath: 'generative-ui/open-generative-ui', route: 'open-gen-ui',
    ideFile: 'frontend/app/open-gen-ui/page.tsx', startLine: 9, endLine: 49,
    prompt: "Make a small quicksort visualization.",
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'a2ui', name: 'Generative UI - A2UI', videoName: 'A2UI',
    // The overview has no agent of its own; it shares the A2UI renderer with its two approaches.
    // Filmed on the Fixed Schema route (the Dynamic Schema agent does not run as published).
    docPath: 'generative-ui/a2ui', route: 'a2ui-fixed-schema',
    ideFile: 'frontend/app/a2ui-fixed-schema/page.tsx', startLine: 1, endLine: 41,
    extraTabs: [{ filePath: 'frontend/app/api/copilotkit-a2ui-fixed-schema/route.ts', startLine: 1, endLine: 54 }],
    prompt: "Find me a flight from SFO to JFK on United for $289.",
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'a2ui-dynamic', name: 'Generative UI - A2UI Dynamic Schema', videoName: 'A2UIDynamicSchema',
    docPath: 'generative-ui/a2ui/dynamic-schema', route: 'declarative-gen-ui',
    ideFile: 'frontend/app/declarative-gen-ui/page.tsx', startLine: 1, endLine: 40,
    extraTabs: [{ filePath: 'backend/pages/a2ui-dynamic/a2ui_dynamic_agent.py', startLine: 1, endLine: 100 }],
    prompt: "Show my team performance.",
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'a2ui-fixed', name: 'Generative UI - A2UI Fixed Schema', videoName: 'A2UIFixedSchema',
    docPath: 'generative-ui/a2ui/fixed-schema', route: 'a2ui-fixed-schema',
    ideFile: 'frontend/app/a2ui-fixed-schema/page.tsx', startLine: 1, endLine: 41,
    extraTabs: [{ filePath: 'backend/pages/a2ui-fixed/a2ui_fixed_agent.py', startLine: 1, endLine: 110 }],
    prompt: "Find me a flight from SFO to JFK on United for $289.",
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'a2ui-styling', name: 'Generative UI - A2UI Styling', videoName: 'A2UIStyling',
    docPath: 'generative-ui/a2ui/styling', route: 'a2ui-styling',
    ideFile: 'frontend/a2ui/theme.css', startLine: 1, endLine: 30,
    extraTabs: [{ filePath: 'frontend/app/a2ui-styling/layout.tsx', startLine: 1, endLine: 7 }],
    prompt: "Find me a flight from SFO to JFK on United for $289.",
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'a2ui-advanced', name: 'Generative UI - A2UI Advanced (progress renderer)', videoName: 'A2UIAdvanced',
    docPath: 'generative-ui/a2ui/advanced', route: 'a2ui-advanced',
    ideFile: 'frontend/components/a2ui-progress.tsx', startLine: 1, endLine: 13,
    extraTabs: [{ filePath: 'frontend/app/a2ui-advanced/page.tsx', startLine: 1, endLine: 21 }],
    prompt: 'Show me my sales dashboard for this quarter.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components-catalogs', name: 'Generative UI - Components: Catalogs', videoName: 'ComponentsCatalogs',
    docPath: 'generative-ui/components/catalogs', route: 'generative-ui/components-sub/catalogs',
    ideFile: 'frontend/app/generative-ui/components-sub/catalogs/catalog.tsx', startLine: 1, endLine: 42,
    prompt: 'Show me two running shoes as product cards in a grid.',
    prompts: ['Show me two running shoes as product cards in a grid.', 'Show me two hiking boots as product cards in a grid.'], // [1]: asked only when the first renders nothing
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components-surfaces', name: 'Generative UI - Components: Surfaces', videoName: 'ComponentsSurfaces',
    docPath: 'generative-ui/components/surfaces', route: 'generative-ui/components-sub/surfaces',
    ideFile: 'frontend/app/generative-ui/components-sub/surfaces/page.tsx', startLine: 10, endLine: 47,
    prompt: 'Show two running shoes in the featured products area: AeroRun 79 dollars image https://picsum.photos/200, Trail 59 dollars image https://picsum.photos/201. No questions.',
    prompts: ['Show two running shoes in the featured products area: AeroRun 79 dollars image https://picsum.photos/200, Trail 59 dollars image https://picsum.photos/201. No questions.', 'Show two hiking boots in the featured products area: SummitPro 129 dollars image https://picsum.photos/202, RidgeLite 99 dollars image https://picsum.photos/203. No questions.'], // [1]: asked only when the first renders nothing
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components-theming', name: 'Generative UI - Components: Theming', videoName: 'ComponentsTheming',
    docPath: 'generative-ui/components/theming', route: 'generative-ui/components-sub/theming',
    ideFile: 'frontend/app/generative-ui/components-sub/theming/page.tsx', startLine: 1, endLine: 24,
    prompt: 'Show me a card with a title, a short description and a primary button.',
    prompts: ['Show me a card with a title, a short description and a primary button.', 'Show me a card titled SummitPro boots with a short description and a Buy button.'], // [1]: asked only when the first renders nothing
    timeouts: { replyStartMs: 60000, replyStreamMs: 60000 },
  },
  {
    id: 'components-transports', name: 'Generative UI - Components: Transports', videoName: 'ComponentsTransports',
    docPath: 'generative-ui/components/transports', route: 'generative-ui/components-sub/transports',
    ideFile: 'frontend/app/generative-ui/components-sub/transports/page.tsx', startLine: 1, endLine: 14,
    prompt: 'Show me a card with a seats slider and a price label.',
    prompts: ['Show me a card with a seats slider and a price label.', 'Show me a card with a storage slider and a monthly price label.'], // [1]: asked only when the first renders nothing
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components-state-actions', name: 'Generative UI - Components: State and actions', videoName: 'ComponentsStateActions',
    docPath: 'generative-ui/components/state-and-actions', route: 'generative-ui/components-sub/state-and-actions',
    ideFile: 'frontend/app/generative-ui/components-sub/state-and-actions/catalog.tsx', startLine: 16, endLine: 53,
    prompt: 'Show me product cards for productId shoe-1 named Runner and productId shoe-2 named Trail.',
    prompts: ['Show me product cards for productId shoe-1 named Runner and productId shoe-2 named Trail.', 'Show me product cards for productId boot-1 named Summit and productId boot-2 named Ridge.'], // [1]: asked only when the first renders nothing
    timeouts: { replyStartMs: 60000, replyStreamMs: 60000 },
  },
  {
    id: 'components-markdown-mode', name: 'Generative UI - Components: Markdown mode', videoName: 'ComponentsMarkdownMode',
    docPath: 'generative-ui/components/markdown-mode', route: 'generative-ui/components-sub/markdown-mode',
    ideFile: 'frontend/app/generative-ui/components-sub/markdown-mode/page.tsx', startLine: 1, endLine: 14,
    prompt: 'Show me a card with a seats slider and a price label.',
    prompts: ['Show me a card with a seats slider and a price label.', 'Show me a card with a storage slider and a monthly price label.'], // [1]: asked only when the first renders nothing
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'tool-based', name: 'Generative UI - Components as Tools', videoName: 'ComponentsAsTools',
    docPath: 'generative-ui/tool-based', route: 'gen-ui-tool-based',
    ideFile: 'frontend/app/gen-ui-tool-based/page.tsx', startLine: 12, endLine: 53,
    extraTabs: [{ filePath: 'backend/pages/tool-based/chart_agent_fix.py', startLine: 1, endLine: 32 }],
    prompt: "Show me a bar chart of quarterly sales: Q1 120, Q2 150, Q3 90, Q4 180.", // the page's agent declares only render_bar_chart
  },
  {
    id: 'components-standard-catalog', name: 'Generative UI - Components: Standard catalog', videoName: 'ComponentsStandardCatalog',
    docPath: 'generative-ui/components/standard-catalog', route: 'generative-ui/components-sub/standard-catalog',
    ideFile: 'frontend/app/generative-ui/components-sub/standard-catalog/page.tsx', startLine: 1, endLine: 20,
    prompt: 'Show a table of three plans, Starter 19 dollars 3 seats, Growth 49 dollars 10 seats, Business 99 dollars 25 seats, and a bar chart of the prices. No questions.',
    prompts: ['Show a table of three plans, Starter 19 dollars 3 seats, Growth 49 dollars 10 seats, Business 99 dollars 25 seats, and a bar chart of the prices. No questions.', 'Show a table of three plans, Basic 15 dollars 2 seats, Pro 45 dollars 8 seats, Premium 120 dollars 30 seats, and a bar chart of the prices. No questions.'], // [1]: asked only when the first renders nothing
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components-from-a2ui', name: 'Generative UI - Components: Adopt from A2UI', videoName: 'ComponentsFromA2UI',
    docPath: 'generative-ui/components/from-a2ui', route: 'generative-ui/components-sub/from-a2ui',
    ideFile: 'frontend/app/generative-ui/components-sub/from-a2ui/page.tsx', startLine: 1, endLine: 36,
    prompt: 'Render UI with two Airport components and an Arrow between them: SFO San Francisco, then JFK New York. No questions.',
    prompts: ['Render UI with two Airport components and an Arrow between them: SFO San Francisco, then JFK New York. No questions.', 'Render UI with two Airport components and an Arrow between them: LAX Los Angeles, then ORD Chicago. No questions.'], // [1]: asked only when the first renders nothing
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'json-render', name: 'Generative UI - JSON Render', videoName: 'JsonRender',
    docPath: 'generative-ui/json-render', route: 'declarative-json-render',
    ideFile: 'frontend/app/declarative-json-render/chat.tsx', startLine: 1, endLine: 22,
    extraTabs: [
      { filePath: 'frontend/app/declarative-json-render/json-render-renderer.tsx', startLine: 1, endLine: 54 },
      { filePath: 'frontend/app/declarative-json-render/catalog.ts', startLine: 1, endLine: 22 },
      { filePath: 'frontend/app/declarative-json-render/registry.tsx', startLine: 1, endLine: 40 },
      { filePath: 'backend/pages/json-render/json_render_agent.py', startLine: 1, endLine: 26 },
    ],
    prompt: 'Show me total revenue with a bar chart of revenue by region.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'hashbrown', name: 'Generative UI - Hashbrown', videoName: 'Hashbrown',
    docPath: 'generative-ui/hashbrown', route: 'declarative-hashbrown',
    ideFile: 'frontend/app/declarative-hashbrown/chat.tsx', startLine: 1, endLine: 22,
    extraTabs: [
      { filePath: 'frontend/app/declarative-hashbrown/hashbrown-renderer.tsx', startLine: 1, endLine: 113 },
      { filePath: 'frontend/app/declarative-hashbrown/page.tsx', startLine: 1, endLine: 19 },
      { filePath: 'backend/pages/hashbrown/hashbrown_agent.py', startLine: 1, endLine: 30 },
    ],
    prompt: 'Show me a sales summary with a revenue metric and a pie chart by segment.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
];
