"use client";
import * as React from "react";
import { Plus, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  createSessionAction,
  selectSession,
  renameSession,
  deleteSessionAction,
} from "@/actions/chat/Chat-actions";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type ChatItem = { id: string; title: string };

export function Sidebar({ chats }: { chats: ChatItem[] }) {
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [editingName, setEditingName] = React.useState<string>("");
  return (
    <aside className="w-64 shrink-0 border-r bg-card/60 p-4 min-h-screen">
      <div className="flex items-center gap-2">
        <form action={createSessionAction} className="w-full">
          <Button className="w-full" variant="outline">
            <Plus className="mr-2 h-4 w-4" /> New Chat
          </Button>
        </form>
      </div>
      <div className="mt-6 text-sm font-medium text-muted-foreground">
        Chats
      </div>
      <ul className="mt-2 space-y-2">
        {chats.map((c) => (
          <li key={c.id} className="group">
            <div className="relative flex items-center justify-between rounded-md bg-white/60 px-2 py-2 text-sm shadow-sm ring-1 ring-border hover:bg-white">
              {editingId === c.id ? (
                <form action={renameSession} className="min-w-0 flex-1">
                  <input type="hidden" name="id" value={c.id} />
                  <input
                    name="name"
                    defaultValue={c.title}
                    className="w-full truncate rounded border px-2 py-1 text-xs"
                    autoFocus
                    onBlur={() => setEditingId(null)}
                  />
                </form>
              ) : (
                <form action={selectSession} className="min-w-0 flex-1">
                  <input type="hidden" name="id" value={c.id} />
                  <button className="w-full truncate text-left">
                    {c.title}
                  </button>
                </form>
              )}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-muted-foreground"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem
                    onSelect={(e) => {
                      e.preventDefault();
                      setEditingId(c.id);
                      setEditingName(c.title);
                    }}
                  >
                    Rename
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <form action={deleteSessionAction}>
                    <input type="hidden" name="id" value={c.id} />
                    <button
                      type="submit"
                      className="w-full rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent text-destructive"
                    >
                      Delete
                    </button>
                  </form>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}
