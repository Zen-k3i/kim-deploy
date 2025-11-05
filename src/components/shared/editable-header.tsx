"use client";

import { useState } from "react";
import { CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type EditableHeaderProps = {
  visualId: string;
  title: string;
  description: string;
  onSave: (payload: {
    visual_id: string;
    title: string;
    description: string;
  }) => void;
  className?: string;
};

export function EditableHeader({
  visualId,
  title,
  description,
  onSave,
  className,
}: EditableHeaderProps) {
  const [editTitle, setEditTitle] = useState<string>(title ?? "");
  const [editDescription, setEditDescription] = useState<string>(
    description ?? ""
  );
  const [isEditing, setIsEditing] = useState<boolean>(false);

  return (
    <CardHeader className={className}>
      <div className="flex items-center gap-2">
        <input
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          placeholder="Title"
          readOnly={!isEditing}
          className="w-full bg-transparent text-lg font-semibold outline-none border-b border-transparent focus:border-muted-foreground/30 disabled:opacity-70"
        />
        {!isEditing ? (
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsEditing(true)}
          >
            Edit
          </Button>
        ) : (
          <Button
            size="sm"
            onClick={() => {
              onSave({
                visual_id: visualId,
                title: editTitle,
                description: editDescription,
              });
              setIsEditing(false);
            }}
          >
            Save
          </Button>
        )}
      </div>
      <textarea
        value={editDescription}
        onChange={(e) => setEditDescription(e.target.value)}
        placeholder="Description"
        rows={2}
        readOnly={!isEditing}
        className="mt-1 w-full resize-none bg-transparent text-sm text-muted-foreground outline-none border-b border-transparent focus:border-muted-foreground/30 disabled:opacity-70"
      />
    </CardHeader>
  );
}
