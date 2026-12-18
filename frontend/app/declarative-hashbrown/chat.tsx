// Doc: https://docs.copilotkit.ai/agno/generative-ui/hashbrown ("Frontend" step 2, chat.tsx), verbatim
// inside an ADDED component (the page shows only the CopilotChat element).
"use client";

import {
  CopilotChat,
  CopilotChatAssistantMessage,
} from "@copilotkit/react-core/v2"; // ADDED: imports
import { HashBrownRenderMessage } from "./hashbrown-renderer"; // ADDED: import

export function Chat() {
  return (
    <CopilotChat
      agentId="hashbrown" // CHANGED: this page's Agno agent (backend/pages/hashbrown/hashbrown_agent.py)
      className="h-full" // CHANGED: full-height layout
      messageView={{
        assistantMessage:
          HashBrownRenderMessage as unknown as typeof CopilotChatAssistantMessage,
      }}
    />
  );
}
