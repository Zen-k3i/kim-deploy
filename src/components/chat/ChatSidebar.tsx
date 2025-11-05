"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  selectSession,
  renameSessionActionPayload,
  deleteSessionActionPayload,
} from "@/actions/chat/Chat-actions";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Pencil, Clock, MoreVertical } from "lucide-react";
import { DeleteConfirmDialog } from "@/components/ui/delete-confirm-dialog";
import { ChatItem } from "@/types/chat";
import { usePathname, useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
// Removed toastConfig for new-chat limit banner

export function ChatSidebar({
  chats,
  className,
}: {
  chats: ChatItem[];
  className?: string;
}) {
  const [chatList, setChatList] = React.useState<ChatItem[]>(chats);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [editingName, setEditingName] = React.useState<string>("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = React.useState(false);
  const [pendingDeleteId, setPendingDeleteId] = React.useState<string | null>(
    null
  );

  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();
  const reachedLimit = chatList.length >= 3;

  const currentSessionId = pathname.startsWith("/chat/")
    ? pathname.split("/chat/")[1]
    : undefined;

  // Sync with prop changes when layout refreshes
  React.useEffect(() => {
    setChatList(chats);
  }, [chats]);

  const startEditing = (chat: ChatItem) => {
    setEditingId(chat.id);
    setEditingName(chat.title);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditingName("");
  };

  const handleNewChatClick = () => {
    // Guard click when limit reached
    if (reachedLimit) return;
    router.push("/chat");
  };

  const handleSave = async () => {
    if (!editingId || !editingName.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const res = await renameSessionActionPayload({
        id: editingId,
        title: editingName.trim(),
      });
      if (res?.error) {
        throw new Error(res.error);
      }

      // Update local state immediately
      setChatList((prev) =>
        prev.map((c) =>
          c.id === editingId ? { ...c, title: editingName.trim() } : c
        )
      );

      // Exit edit mode after successful save
      cancelEditing();
    } catch (error) {
      console.error("Failed to rename session:", error);
      toast({
        title: "Rename failed",
        description: "Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      const isActive = currentSessionId === id;
      const res = await deleteSessionActionPayload({ id });
      if (res?.error) {
        throw new Error(res.error);
      }

      // Optimistically remove from local list
      setChatList((prev) => prev.filter((c) => c.id !== id));

      // If deleting the active session, navigate away and refresh
      if (isActive) {
        router.push("/chat");
        router.refresh();
      }
      // If not active: keep current view, no refresh
    } catch (error) {
      console.error("Failed to delete session:", error);
      toast({
        title: "Delete failed",
        description: "Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const requestDelete = (id: string) => {
    setPendingDeleteId(id);
    setShowDeleteConfirm(true);
  };

  return (
    <aside
      className={`w-64 bg-white border-r border-gray-200 flex flex-col ${
        className || ""
      }`}
    >
      {/* New Chat Button */}
      <div className="px-4 py-4">
        {reachedLimit && (
          <div className="mb-2 rounded-md border border-primary-200 bg-primary-100/20 text-foreground text-xs px-3 py-2">
            Cannot create session. You can have up to 3 chat sessions. Delete
            one to start a new chat.
          </div>
        )}
        <Button
          type="button"
          onClick={handleNewChatClick}
          className={`w-full justify-start gap-3 h-11 px-4 py-2 rounded-md text-foreground font-medium border-0 transition-colors ${
            reachedLimit
              ? "bg-gray-100 opacity-60 cursor-not-allowed"
              : "bg-transparent hover:bg-primary-100/20 cursor-pointer"
          }`}
          variant="ghost"
          disabled={isSubmitting || reachedLimit}
        >
          <Pencil className="h-4 w-4 text-foreground" />
          <span className="text-foreground text-p2">New Chat</span>
        </Button>
      </div>

      {/* Separator Line */}
      <div className="border-t border-gray-200 mx-4"></div>

      {/* History Section */}
      <div className="flex-1 overflow-hidden flex flex-col mt-2 ">
        <div className="px-4 py-3 flex items-center gap-2">
          <Clock className="h-4 w-4 text-foreground" />
          <span className="text-s2 font-semibold text-foreground">History</span>
        </div>

        <ul className="flex-1 overflow-y-auto p-5 z-0">
          {chatList.map((c) => {
            const isActive = currentSessionId === c.id;
            return (
              <li key={c.id} className="relative group">
                {/* Vertical line on left always visible */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-0.5 transition-colors bg-gray-300 z-0 ${
                    isActive ? "bg-blue-500" : ""
                  }`}
                ></div>

                {editingId === c.id ? (
                  <input
                    value={editingName}
                    onChange={(e) => setEditingName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleSave();
                        cancelEditing();
                      } else if (e.key === "Escape") {
                        e.preventDefault();
                        cancelEditing();
                      }
                    }}
                    onBlur={handleSave}
                    className="w-full truncate px-4 py-2 pl-6 text-sm border border-gray-300 rounded cursor-pointer"
                    autoFocus
                    disabled={isSubmitting}
                  />
                ) : (
                  <div
                    className={`flex items-center justify-between pl-3 transition-colors cursor-pointer ${
                      isActive ? "bg-primary-100/20" : "hover:bg-primary-100/20"
                    }`}
                  >
                    <form action={selectSession} className="flex-1 min-w-0">
                      <input type="hidden" name="id" value={c.id} />
                      <button
                        type="submit"
                        title={c.title}
                        className={`w-full text-left truncate py-2.5 text-p2 transition-colors cursor-pointer ${
                          isActive
                            ? "text-var(--color-foreground) font-semibold"
                            : "text-var(--color-foreground) hover:text-var(--color-foreground)"
                        }`}
                      >
                        {c.title}
                      </button>
                    </form>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="p-1 mr-2 text-p2  text-var(--color-foreground) hover:bg-gray-100 rounded opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                          <MoreVertical size={16} />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => startEditing(c)}
                          className="cursor-pointer"
                        >
                          Rename
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <button
                          onClick={() => requestDelete(c.id)}
                          className="w-full text-left text-red-500 hover:text-red-700 hover:bg-red-50 px-2 py-1.5 text-p2 rounded transition-colors cursor-pointer"
                          disabled={isSubmitting}
                        >
                          Delete
                        </button>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
        onConfirm={() => {
          if (pendingDeleteId) void handleDelete(pendingDeleteId);
          setShowDeleteConfirm(false);
          setPendingDeleteId(null);
        }}
        title="Are you absolutely sure?"
        description="This action cannot be undone. This will permanently delete your chat session."
        confirmText="Delete"
        isLoading={isSubmitting}
      />
    </aside>
  );
}
