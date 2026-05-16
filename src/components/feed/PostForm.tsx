"use client";

import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";

export function PostForm() {
  return (
    <div className="bg-white rounded-xl border border-fuchsia-100 p-4 shadow-sm">
      <div className="flex gap-3">
        <Avatar alt="You" />
        <div className="flex-1">
          <textarea
            className="w-full resize-none rounded-lg border border-zinc-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-400 focus:border-transparent"
            rows={3}
            placeholder="What's on your mind?"
          />
          <div className="flex items-center justify-between mt-3">
            <div className="flex gap-2">
              <button className="p-2 text-zinc-400 hover:text-fuchsia-500 hover:bg-fuchsia-50 rounded-lg transition-colors" title="Add photo">
                📷
              </button>
              <button className="p-2 text-zinc-400 hover:text-fuchsia-500 hover:bg-fuchsia-50 rounded-lg transition-colors" title="Add tags">
                🏷️
              </button>
            </div>
            <Button size="sm">Post</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
