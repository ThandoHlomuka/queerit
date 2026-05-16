import { Card } from "@/components/ui/Card";
import type { Resource } from "@/lib/types";

interface ResourceCardProps {
  resource: Resource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <Card hover>
      <div className="flex items-start justify-between mb-2">
        <span className="text-xs font-medium text-fuchsia-600 bg-fuchsia-50 px-2 py-1 rounded-full">
          {resource.category}
        </span>
        <span className="text-sm text-zinc-400">{'★'.repeat(Math.round(resource.rating))}</span>
      </div>
      <h3 className="font-semibold text-zinc-900 mb-1">{resource.name}</h3>
      <p className="text-sm text-zinc-500 mb-3">{resource.description}</p>
      {resource.address && (
        <p className="text-xs text-zinc-400 mb-1">📍 {resource.address}</p>
      )}
      {resource.phone && (
        <p className="text-xs text-zinc-400 mb-1">📞 {resource.phone}</p>
      )}
      {resource.website && (
        <a
          href={resource.website}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-fuchsia-600 hover:underline"
        >
          🔗 Visit website
        </a>
      )}
      <div className="flex flex-wrap gap-1 mt-3">
        {resource.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs bg-zinc-100 text-zinc-500 px-2 py-0.5 rounded-full"
          >
            #{tag}
          </span>
        ))}
      </div>
    </Card>
  );
}
