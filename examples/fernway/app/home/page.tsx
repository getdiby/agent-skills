import { Card } from "@/components/ui/card";
import { getPlants } from "@/lib/plants";

// Home on the web. Sittings start in the apps only, so this page has no sitter card in v1.
export default async function HomePage() {
  const due = await getPlants({ dueWithinDays: 1 });
  return (
    <main className="flex flex-col gap-3 p-4">
      <h1 className="text-xl font-extrabold">Home</h1>
      <Card>
        <p className="text-xs font-semibold uppercase text-muted-foreground">Needs water soon</p>
        <ul>
          {due.map((plant) => (
            <li key={plant.id} className="flex items-center justify-between border-t border-border py-2 first:border-0">
              <span>
                {plant.emoji} {plant.name}
                <small className="block text-muted-foreground">Every {plant.everyDays} days</small>
              </span>
              <span className="text-muted-foreground">Today</span>
            </li>
          ))}
        </ul>
      </Card>
    </main>
  );
}
