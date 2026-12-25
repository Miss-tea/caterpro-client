// Marigold strands hanging from the tent edge.
const strands = [7, 4, 5, 3, 6, 3, 5, 4, 7];

export default function Garland() {
  return (
    <div aria-hidden className="pointer-events-none flex justify-between px-2">
      {strands.map((count, i) => (
        <span key={i} className={`strand flex-col items-center ${i % 2 ? "hidden sm:flex" : "flex"}`} style={{ animationDelay: `${i * -0.7}s` }}>
          {Array.from({ length: count }, (_, n) => (
            <span key={n} className="-mt-1 size-4 rounded-full border-4 border-dotted border-turmeric bg-[#F07800]" />
          ))}
          <span className="size-3 rotate-45 rounded-tl-full bg-leaf" />
        </span>
      ))}
    </div>
  );
}
