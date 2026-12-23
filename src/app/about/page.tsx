export default function About() {
  return (
    <main className="mx-auto max-w-5xl p-6 py-16">
      <h1 className="text-5xl font-bold">Catering that brings people together</h1>
      <p className="mt-6 max-w-3xl text-lg">CaterPro helps hosts compare trusted catering packages and helps professional managers grow their event businesses.</p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {[["Plan", "Choose menus and guest counts."], ["Book", "Send a confirmed event request."], ["Celebrate", "Track every stage with CaterPro."]].map(([title, text]) => (
          <article key={title} className="rounded-3xl bg-white p-6"><h2 className="text-2xl font-bold">{title}</h2><p className="mt-2">{text}</p></article>
        ))}
      </div>
    </main>
  );
}
