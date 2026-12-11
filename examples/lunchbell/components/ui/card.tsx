export function Card({ children }: { children: React.ReactNode }) {
  return <div className="rounded-2xl bg-card p-4 shadow-sm">{children}</div>;
}
