import { Card } from "@/components/ui/card";
import { getPlant } from "@/lib/plants";

export default async function PlantPage({ params }: { params: Promise<{ slug: string }> }) {
  const plant = await getPlant((await params).slug);
  return (
    <main className="flex flex-col gap-3 p-4">
      <h1 className="text-xl font-extrabold">{plant.name}</h1>
      <Card>
        <dl className="grid grid-cols-2 gap-2 text-sm">
          <dt className="text-muted-foreground">Last watered</dt>
          <dd>{plant.lastWateredLabel}</dd>
          <dt className="text-muted-foreground">Next</dt>
          <dd>{plant.nextWaterLabel}</dd>
        </dl>
      </Card>
    </main>
  );
}
