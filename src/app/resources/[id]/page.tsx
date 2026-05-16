import { Button } from "@/components/ui/Button";

export default function ResourceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="bg-white rounded-xl border border-fuchsia-100 p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-zinc-900 mb-2">Resource Details</h1>
        <p className="text-zinc-500 mb-4">Detailed information about this resource.</p>
        <Button>Visit website</Button>
      </div>
    </div>
  );
}
