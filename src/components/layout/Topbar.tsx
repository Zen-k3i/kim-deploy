import { Bell, Sparkles } from "lucide-react";

export function Topbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b px-6">
      <div className="flex items-center gap-2 text-lg font-semibold">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary text-white">
          <Sparkles size={16} />
        </span>
        <span>
          Explore with <span className="text-primary">AI</span>
        </span>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-muted-foreground">
          <Bell size={16} />
        </button>
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-fuchsia-500 to-purple-500" />
          <div className="text-sm font-medium">Admin</div>
        </div>
      </div>
    </header>
  );
}
