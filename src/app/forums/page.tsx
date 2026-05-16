import { Card } from "@/components/ui/Card";
import type { ForumCategory } from "@/lib/types";

const categories: ForumCategory[] = [
  {
    id: "1",
    name: "Coming Out",
    description: "Share your story, ask for advice, and find support around coming out.",
    threadCount: 234,
    postCount: 1890,
    icon: "🌈",
  },
  {
    id: "2",
    name: "Relationships",
    description: "Discuss dating, partnerships, and queer relationship dynamics.",
    threadCount: 456,
    postCount: 3201,
    icon: "💕",
  },
  {
    id: "3",
    name: "Health & Wellness",
    description: "Mental health, physical health, and wellness resources and discussions.",
    threadCount: 189,
    postCount: 1456,
    icon: "🧠",
  },
  {
    id: "4",
    name: "Arts & Culture",
    description: "Queer art, literature, film, music, and cultural events.",
    threadCount: 312,
    postCount: 2100,
    icon: "🎨",
  },
  {
    id: "5",
    name: "Advocacy & Politics",
    description: "LGBTQ+ rights, activism, and political discussions.",
    threadCount: 178,
    postCount: 1567,
    icon: "✊",
  },
  {
    id: "6",
    name: "Identity & Exploration",
    description: "Discuss gender identity, sexuality, and finding yourself.",
    threadCount: 267,
    postCount: 1987,
    icon: "🔍",
  },
];

export default function ForumsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-zinc-900 mb-6">Community Forums</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {categories.map((category) => (
          <Card key={category.id} hover className="cursor-pointer">
            <div className="flex items-start gap-4">
              <span className="text-3xl">{category.icon}</span>
              <div>
                <h3 className="font-semibold text-zinc-900 mb-1">{category.name}</h3>
                <p className="text-sm text-zinc-500 mb-2">{category.description}</p>
                <div className="flex gap-3 text-xs text-zinc-400">
                  <span>{category.threadCount} threads</span>
                  <span>{category.postCount} posts</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
