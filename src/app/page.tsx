import Link from "next/link";
import { Button } from "@/components/ui/Button";

const features = [
  {
    title: "Social Feed",
    description: "Share your stories, thoughts, and moments with the community.",
    href: "/feed",
    emoji: "💬",
  },
  {
    title: "Events",
    description: "Discover and create queer-friendly events near you.",
    href: "/events",
    emoji: "📅",
  },
  {
    title: "Resources",
    description: "Find LGBTQ+ friendly services, spaces, and support.",
    href: "/resources",
    emoji: "📍",
  },
  {
    title: "Community Forums",
    description: "Connect in discussions across topics that matter to you.",
    href: "/forums",
    emoji: "🌐",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <section className="w-full bg-gradient-to-br from-fuchsia-50 via-violet-50 to-blue-50 py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            <span className="bg-gradient-to-r from-fuchsia-500 via-violet-500 to-blue-500 bg-clip-text text-transparent">
              Your space.
              <br />
              Your community.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-600 mb-8 max-w-2xl mx-auto">
            queerit is a lifestyle platform built by and for the LGBTQ+
            community. Connect, share resources, discover events, and find your
            people.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/register">
              <Button size="lg">Join the community</Button>
            </Link>
            <Link href="/feed">
              <Button variant="outline" size="lg">
                Explore feed
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="w-full max-w-6xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <Link
              key={feature.href}
              href={feature.href}
              className="group bg-white rounded-xl border border-fuchsia-100 p-6 shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
            >
              <span className="text-3xl mb-4 block">{feature.emoji}</span>
              <h3 className="text-lg font-semibold text-zinc-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-zinc-500">{feature.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
