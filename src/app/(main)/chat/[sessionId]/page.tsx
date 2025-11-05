import ChatSessionPage from "@/components/chat/ChatSessionPage";
import {
  getChatHistoriesAction,
  sendMessageWithSessionId,
} from "@/actions/chat/Chat-actions";

type Params = {
  params: Promise<{ sessionId: string }>;
};

export default async function Page({ params }: Params) {
  const { sessionId } = await params;

  const histories = await getChatHistoriesAction(sessionId);

  const action = sendMessageWithSessionId.bind(null, sessionId);

  return (
    <ChatSessionPage
      sessionId={sessionId}
      messages={histories}
      action={action}
    />
  );
}
