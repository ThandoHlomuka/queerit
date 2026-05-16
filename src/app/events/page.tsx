import { EventCard } from "@/components/events/EventCard";
import { Button } from "@/components/ui/Button";
import type { Event } from "@/lib/types";

const mockEvents: Event[] = [
  {
    id: "1",
    title: "Pride Picnic in the Park",
    description: "Join us for a community picnic with food, music, and games. All are welcome!",
    date: "2026-06-15",
    time: "2026-06-15T12:00:00",
    location: "Central Park, NYC",
    organizer: {
      id: "1",
      username: "prideorganizers",
      displayName: "Pride Collective",
      avatarUrl: "",
      bio: "Community organizers",
      pronouns: "",
      joinedAt: "2024-01-01",
    },
    attendees: 89,
    category: "social",
  },
  {
    id: "2",
    title: "Queer Movie Night: Moonlight",
    description: "Screening of the Oscar-winning film followed by a discussion group.",
    date: "2026-05-28",
    time: "2026-05-28T19:00:00",
    location: "The Rainbow Room, 123 Main St",
    organizer: {
      id: "2",
      username: "filmqueer",
      displayName: "Queer Cinema Club",
      avatarUrl: "",
      bio: "Film lovers",
      pronouns: "",
      joinedAt: "2024-02-10",
    },
    attendees: 34,
    category: "culture",
  },
  {
    id: "3",
    title: "Trans & Non-Binary Support Group",
    description: "Monthly peer-led support group. Safe space for trans and non-binary folks.",
    date: "2026-06-01",
    time: "2026-06-01T18:00:00",
    location: "Community Center, 456 Oak Ave",
    organizer: {
      id: "3",
      username: "transsupport",
      displayName: "Trans Support Network",
      avatarUrl: "",
      bio: "Supporting our community",
      pronouns: "",
      joinedAt: "2024-01-20",
    },
    attendees: 22,
    category: "support",
  },
];

export default function EventsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-zinc-900">Events</h1>
        <Button>Create event</Button>
      </div>
      <div className="space-y-4">
        {mockEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
