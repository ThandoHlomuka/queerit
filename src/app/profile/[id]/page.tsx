import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Card className="text-center">
        <div className="flex flex-col items-center gap-4">
          <Avatar size="lg" alt="User" />
          <div>
            <h1 className="text-xl font-bold text-zinc-900">@{id}</h1>
            <p className="text-sm text-zinc-500 mt-1">Member since 2025</p>
          </div>
          <Button>Edit profile</Button>
        </div>
      </Card>
    </div>
  );
}
