export default function Contact() {
  return (
    <main className="mx-auto max-w-4xl p-6 py-16">
      <h1 className="text-5xl font-bold">Contact CaterPro</h1>
      <form className="mt-8 grid gap-4 rounded-3xl bg-white p-6">
        <input required placeholder="Name" className="rounded-xl border p-3" />
        <input required type="email" placeholder="Email" className="rounded-xl border p-3" />
        <textarea required rows={5} placeholder="How can we help?" className="rounded-xl border p-3" />
        <button type="button" className="btn-primary">Send Message</button>
      </form>
    </main>
  );
}
