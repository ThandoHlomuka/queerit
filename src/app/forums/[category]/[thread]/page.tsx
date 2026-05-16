import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";

export default async function ThreadPage({
  params,
}: {
  params: Promise<{ category: string; thread: string }>;
}) {
  const { category, thread } = await params;
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Card>
        <h1 className="text-xl font-bold text-zinc-900 mb-2">Thread</h1>
        <p className="text-zinc-500">Viewing thread in {category}.</p>
      </Card>
    </div>
  );
}
