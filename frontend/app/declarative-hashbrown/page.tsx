// ADDED: route for https://docs.copilotkit.ai/agno/generative-ui/hashbrown (the page shows no page or
// provider). Step 1, "Wrap the chat in HashBrownDashboard", around the page's chat.
"use client";

import { CopilotKit } from "@copilotkit/react-core/v2";
import { HashBrownDashboard } from "./hashbrown-renderer";
import { Chat } from "./chat";

export default function HashbrownRoute() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="hashbrown">
      <HashBrownDashboard>
        <div style={{ height: "100vh" }}>
          <Chat />
        </div>
      </HashBrownDashboard>
    </CopilotKit>
  );
}
