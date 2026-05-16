import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { formatDate, formatTime } from "@/lib/utils";
import type { Event } from "@/lib/types";

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  return (
    <Card hover>
      <div className="flex gap-4">
        <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-fuchsia-100 to-violet-100 rounded-xl flex flex-col items-center justify-center">
          <span className="text-xs font-bold text-fuchsia-600 uppercase">
            {new Date(event.date).toLocaleDateString("en-US", { month: "short" })}
          </span>
          <span className="text-xl font-bold text-fuchsia-700">
            {new Date(event.date).getDate()}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-zinc-900 mb-1">{event.title}</h3>
          <p className="text-sm text-zinc-500 mb-2">{event.description}</p>
          <div className="flex items-center gap-3 text-xs text-zinc-400 mb-3">
            <span>🕐 {formatTime(event.time)}</span>
            <span>📍 {event.location}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Avatar src={event.organizer.avatarUrl} alt={event.organizer.displayName} size="sm" />
              <span className="text-xs text-zinc-500">{event.organizer.displayName}</span>
            </div>
            <Button size="sm" variant="secondary">
              RSVP · {event.attendees}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
