import { PostForm } from "@/components/feed/PostForm";
import { PostCard } from "@/components/feed/PostCard";
import type { Post } from "@/lib/types";

const mockPosts: Post[] = [
  {
    id: "1",
    author: {
      id: "1",
      username: "alex",
      displayName: "Alex Rivera",
      avatarUrl: "",
      bio: "They/them · Artist & activist",
      pronouns: "they/them",
      joinedAt: "2024-01-15",
    },
    content: "Just came out to my family and it went better than I ever imagined! So grateful for this community 🏳️‍🌈",
    likes: 142,
    comments: 23,
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    tags: ["comingout", "pride"],
  },
  {
    id: "2",
    author: {
      id: "2",
      username: "jordan",
      displayName: "Jordan Kim",
      avatarUrl: "",
      bio: "she/her · Queer joy enthusiast",
      pronouns: "she/her",
      joinedAt: "2024-03-20",
    },
    content: "Anyone know good LGBTQ+ friendly cafes in Brooklyn? Looking for a new spot to work from ✨",
    likes: 56,
    comments: 34,
    createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    tags: ["recommendations", "nyc"],
  },
  {
    id: "3",
    author: {
      id: "3",
      username: "sam",
      displayName: "Sam Taylor",
      avatarUrl: "",
      bio: "he/him · Book lover & advocate",
      pronouns: "he/him",
      joinedAt: "2024-06-01",
    },
    content: "Started a new queer book club! We're reading 'On Earth We're Briefly Gorgeous' this month. DM me if you want to join 📚",
    likes: 89,
    comments: 17,
    createdAt: new Date(Date.now() - 1000 * 60 * 300).toISOString(),
    tags: ["bookclub", "reading"],
  },
];

export default function FeedPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-zinc-900 mb-6">Feed</h1>
      <div className="space-y-4">
        <PostForm />
        {mockPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
