import { Topbar } from "@/components/layout/Topbar";
import { Card } from "@/components/ui/Card";
import { ChatPanel } from "@/components/chat/ChatPanel";
import { Disclaimer } from "@/components/ui/Disclaimer";

export default function ChatPage() {
  return (
    <>
      <Topbar title="AI Coach" subtitle="Grounded in your last 7 days of data." />
      <Card>
        <ChatPanel />
      </Card>
      <Disclaimer />
    </>
  );
}
