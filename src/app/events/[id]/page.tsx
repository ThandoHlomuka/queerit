import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";

export default function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="bg-white rounded-xl border border-fuchsia-100 p-6 shadow-sm">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-zinc-900 mb-2">Event Details</h1>
            <p className="text-zinc-500">Event information and RSVP.</p>
          </div>
          <Button>RSVP</Button>
        </div>
      </div>
    </div>
  );
}
