export default function StatCards({ items }: { items: [string, string | number][] }) {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {items.map(([label, value]) => (
        <article key={label} className="rounded-2xl border-t-4 border-turmeric bg-white p-5">
          <p>{label}</p>
          <b className="font-mono text-3xl">{value}</b>
        </article>
      ))}
    </div>
  );
}
