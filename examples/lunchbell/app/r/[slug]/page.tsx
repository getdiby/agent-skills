import { Card } from "@/components/ui/card";
import { getRestaurant } from "@/lib/restaurants";

// The restaurant page on the web. Group orders start in the apps only in v1, so this page has no group button.
export default async function RestaurantPage({ params }: { params: Promise<{ slug: string }> }) {
  const restaurant = await getRestaurant((await params).slug);
  return (
    <main className="flex flex-col gap-3 p-4">
      <h1 className="text-xl font-extrabold">{restaurant.name}</h1>
      <p className="text-muted-foreground">{restaurant.cuisine} · {restaurant.eta}</p>
      <Card>
        <p className="text-xs font-semibold uppercase text-muted-foreground">Popular</p>
        <ul>
          {restaurant.popular.map((dish) => (
            <li key={dish.id} className="flex items-center justify-between border-t border-border py-2 first:border-0">
              <span>{dish.emoji} {dish.name}</span>
              <span>{dish.priceLabel}</span>
            </li>
          ))}
        </ul>
      </Card>
    </main>
  );
}
