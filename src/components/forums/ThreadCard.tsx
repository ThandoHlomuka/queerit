import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { timeAgo } from "@/lib/utils";
import type { ForumThread } from "@/lib/types";

interface ThreadCardProps {
  thread: ForumThread;
}

export function ThreadCard({ thread }: ThreadCardProps) {
  return (
    <Card hover>
      <div className="flex gap-3">
        <Avatar src={thread.author.avatarUrl} alt={thread.author.displayName} size="md" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            {thread.pinned && (
              <span className="text-xs text-fuchsia-600 font-medium">📌 Pinned</span>
            )}
            <h3 className="font-semibold text-zinc-900 text-sm">{thread.title}</h3>
          </div>
          <p className="text-sm text-zinc-500 mb-2 line-clamp-2">{thread.content}</p>
          <div className="flex items-center gap-3 text-xs text-zinc-400">
            <span>{thread.author.displayName}</span>
            <span>·</span>
            <span>{timeAgo(thread.createdAt)}</span>
            <span>·</span>
            <span>💬 {thread.replies} replies</span>
            <span>👁️ {thread.views} views</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
