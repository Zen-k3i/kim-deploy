import { ChatSidebar } from "@/components/chat/ChatSidebar";
import ClientOnly from "@/components/shared/ClientOnly";
import { getSessions } from "@/services/chatService";

export default async function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const sessions = getSessions();
  const chats = sessions.map((s) => ({
    id: s.id,
    title: s.title,
    createdAt: s.createdAt,
  }));

  return (
    <div className="flex h-[calc(100vh-124px)] bg-white rounded-lg overflow-hidden">
      <ClientOnly>
        <ChatSidebar chats={chats} />
      </ClientOnly>
      <div className="flex-1">{children}</div>
    </div>
  );
}
