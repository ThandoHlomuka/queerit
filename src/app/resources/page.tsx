import { ResourceCard } from "@/components/resources/ResourceCard";
import type { Resource } from "@/lib/types";

const mockResources: Resource[] = [
  {
    id: "1",
    name: "The Center LGBTQ+",
    description: "Comprehensive support services including counseling, health services, and community programs.",
    category: "Community Center",
    address: "208 W 13th St, New York, NY",
    phone: "(212) 620-7310",
    website: "https://example.com/center",
    tags: ["counseling", "health", "community"],
    rating: 5,
  },
  {
    id: "2",
    name: "Queer Health Clinic",
    description: "Affirming healthcare services specializing in LGBTQ+ primary care, hormone therapy, and PrEP.",
    category: "Healthcare",
    address: "555 Wellness Blvd, Suite 200",
    phone: "(555) 123-4567",
    website: "https://example.com/health",
    tags: ["healthcare", "hrt", "prep"],
    rating: 4,
  },
  {
    id: "3",
    name: "Rainbow Legal Aid",
    description: "Free legal services for the LGBTQ+ community including name changes, immigration, and discrimination cases.",
    category: "Legal",
    phone: "(555) 987-6543",
    website: "https://example.com/legal",
    tags: ["legal", "name-change", "immigration"],
    rating: 5,
  },
];

export default function ResourcesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-zinc-900 mb-6">Resources</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {mockResources.map((resource) => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
      </div>
    </div>
  );
}
