"use client"; // HARNESS: Next route needs a client component
// Doc: https://docs.copilotkit.ai/agno/prebuilt-components/chat-controls ("Programmatically open or close")
import {
  CopilotChatConfigurationProvider, // ADDED: the doc's callout wraps the button and the chat in one provider
  CopilotSidebar, // ADDED: the chat the buttons open (the doc's `defaultOpen` snippet below)
  useCopilotChatConfiguration,
} from "@copilotkit/react-core/v2";

function OpenChatButton() {
  const config = useCopilotChatConfiguration();

  // setModalOpen is only present when a provider in the tree owns modal state
  // (the prebuilt CopilotPopup / CopilotSidebar create it for you).
  if (!config?.setModalOpen) return null;

  return (
    <button onClick={() => config.setModalOpen(true)}>
      Ask the assistant
    </button>
  );
}

// ADDED: the doc's toggle is bare <button> JSX reading `config`; it sits in a component like OpenChatButton.
function ToggleChatButton() {
  const config = useCopilotChatConfiguration();
  if (!config?.setModalOpen) return null;

  return (
    <button onClick={() => config.setModalOpen(!config.isModalOpen)}>
      {config.isModalOpen ? "Close chat" : "Open chat"}
    </button>
  );
}

export default function Page() {
  // ADDED: "To open the chat from a button outside it, ... wrap the button and the chat in one
  // <CopilotChatConfigurationProvider isModalDefaultOpen={false}>" (the doc's callout, verbatim props).
  return (
    <CopilotChatConfigurationProvider isModalDefaultOpen={false}>
      <main style={{ padding: 24, display: "flex", gap: 12 }}>{/* HARNESS: layout */}
        <OpenChatButton />
        <ToggleChatButton />
      </main>
      <CopilotSidebar defaultOpen={false} />
    </CopilotChatConfigurationProvider>
  );
}
