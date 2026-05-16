import { ThreadCard } from "@/components/forums/ThreadCard";
import { Button } from "@/components/ui/Button";
import type { ForumThread } from "@/lib/types";

const mockThreads: ForumThread[] = [
  {
    id: "1",
    title: "Tips for coming out to conservative parents?",
    author: {
      id: "1",
      username: "nervous_nova",
      displayName: "Nova",
      avatarUrl: "",
      bio: "",
      pronouns: "they/them",
      joinedAt: "2025-01-10",
    },
    content: "I'm planning to come out to my parents next week and I'm really nervous. They're quite conservative and I don't know how they'll react. Has anyone been through this? Any advice would mean the world to me.",
    replies: 45,
    views: 1203,
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    lastActivity: new Date().toISOString(),
    pinned: true,
  },
  {
    id: "2",
    title: "How did you know you were non-binary?",
    author: {
      id: "2",
      username: "questioning_quinn",
      displayName: "Quinn",
      avatarUrl: "",
      bio: "",
      pronouns: "they/them",
      joinedAt: "2025-03-05",
    },
    content: "I've been questioning my gender identity lately and would love to hear other people's experiences with realizing they're non-binary.",
    replies: 32,
    views: 890,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    lastActivity: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    pinned: false,
  },
];

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const categoryName = category.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">{categoryName}</h1>
          <p className="text-sm text-zinc-500">Browse discussions or start a new thread.</p>
        </div>
        <Button>New thread</Button>
      </div>
      <div className="space-y-3">
        {mockThreads.map((thread) => (
          <ThreadCard key={thread.id} thread={thread} />
        ))}
      </div>
    </div>
  );
}
