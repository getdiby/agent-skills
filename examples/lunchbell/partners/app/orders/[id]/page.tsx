import { Card } from "@/components/ui/card";
import { AcceptButton } from "@/components/accept-button";
import { getOrder } from "@/lib/orders";

// The restaurant tablet: one order. Group orders arrive as one long list today, with no names.
export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const order = await getOrder((await params).id);
  return (
    <main className="flex flex-col gap-3 p-4">
      <h1 className="text-xl font-extrabold">Order #{order.number}</h1>
      <Card>
        <ul>
          {order.items.map((item) => (
            <li key={item.id} className="flex justify-between border-t border-border py-2 first:border-0">
              <span>{item.quantity} × {item.name}</span>
            </li>
          ))}
        </ul>
      </Card>
      <AcceptButton orderId={order.id} />
    </main>
  );
}
