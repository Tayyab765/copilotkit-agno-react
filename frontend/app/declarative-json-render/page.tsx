// ADDED: route for https://docs.copilotkit.ai/agno/generative-ui/json-render (the page shows no page or
// provider). A provider around the page's chat.
"use client";

import { CopilotKit } from "@copilotkit/react-core/v2";
import { Chat } from "./chat";

export default function JsonRenderRoute() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="json-render">
      <div style={{ height: "100vh" }}>
        <Chat />
      </div>
    </CopilotKit>
  );
}
