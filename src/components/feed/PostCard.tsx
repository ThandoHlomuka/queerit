import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { timeAgo } from "@/lib/utils";
import type { Post } from "@/lib/types";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Card hover>
      <div className="flex gap-3">
        <Avatar src={post.author.avatarUrl} alt={post.author.displayName} size="md" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-sm text-zinc-900">
              {post.author.displayName}
            </span>
            <span className="text-xs text-zinc-400">
              {post.author.pronouns && `(${post.author.pronouns})`}
            </span>
            <span className="text-xs text-zinc-400">·</span>
            <span className="text-xs text-zinc-400">{timeAgo(post.createdAt)}</span>
          </div>
          <p className="text-sm text-zinc-700 mb-3">{post.content}</p>
          {post.imageUrl && (
            <img
              src={post.imageUrl}
              alt="Post image"
              className="rounded-lg w-full object-cover max-h-80 mb-3"
            />
          )}
          <div className="flex items-center gap-4 text-sm text-zinc-400">
            <button className="flex items-center gap-1 hover:text-fuchsia-500 transition-colors">
              ♥ {post.likes}
            </button>
            <button className="flex items-center gap-1 hover:text-fuchsia-500 transition-colors">
              💬 {post.comments}
            </button>
          </div>
        </div>
      </div>
    </Card>
  );
}
