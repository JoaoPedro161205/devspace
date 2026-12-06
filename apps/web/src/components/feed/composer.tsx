"use client";

import { useState } from "react";
import { Code2, Image as ImageIcon, ListPlus, Smile } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { currentUser } from "@/lib/mock-data";

export function Composer() {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);

  return (
    <div className="rounded-xl border border-border bg-surface-1 p-4">
      <div className="flex gap-3">
        <Avatar src={currentUser.avatarUrl} name={currentUser.name} size={40} />
        <div className="flex-1">
          <Textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setFocused(true)}
            placeholder="What are you building today?"
            rows={focused || value ? 3 : 1}
            className="border-none bg-transparent px-0 py-1.5 text-sm focus-visible:ring-0"
          />

          <div className="mt-2 flex items-center gap-1 border-t border-border pt-3">
            <ToolbarButton icon={Code2} label="Code" />
            <ToolbarButton icon={ImageIcon} label="Image" />
            <ToolbarButton icon={ListPlus} label="Tag" />
            <ToolbarButton icon={Smile} label="Emoji" />
            <Button size="sm" className="ml-auto" disabled={!value.trim()}>
              Post
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ToolbarButton({ icon: Icon, label }: { icon: typeof Code2; label: string }) {
  return (
    <button
      type="button"
      className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-surface-2 hover:text-accent"
      title={label}
    >
      <Icon className="size-4" />
    </button>
  );
}
