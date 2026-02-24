export default function Commercial() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h1 className="text-4xl font-bold tracking-tight text-[var(--brand-blue)] md:text-5xl">
          Commercial & Investor Cleanouts
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-gray-600">
          Reliable cleanouts for landlords, property managers, and real estate investors.
          Fast turnaround and clear communication.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Rental turnovers", "Clear units quickly so you can re-rent faster."],
            ["Eviction / move-out cleanouts", "Efficient clear-outs with photo updates if needed."],
            ["Foreclosure cleanouts", "Get the property ready for repairs or listing."],
            ["Contractor debris haul-off", "Jobsite debris pickup (no hazmat)."],
            ["Back-lot / dumpster overflow", "Bulk item removal for small businesses."],
            ["Ongoing pickup plans", "Repeat service available for managed properties."],
          ].map(([title, desc]) => (
            <div key={title} className="rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-[var(--brand-blue)]">{title}</h2>
              <p className="mt-2 text-sm text-gray-600">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-gray-200 bg-gray-50 p-8">
          <h3 className="text-xl font-semibold text-[var(--brand-blue)]">Get a fast quote</h3>
          <p className="mt-2 text-sm text-gray-600">
            Text photos of the space/items and the address/city. We’ll respond quickly.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="sms:+13098688265"
              className="inline-flex items-center justify-center rounded-xl bg-[var(--brand-blue)] px-6 py-3 text-white shadow-sm transition hover:bg-[var(--brand-blue-light)]"
            >
              Text Photos
            </a>
            <a
              href="mailto:contact@trashdashcentralillinois.com"
              className="inline-flex items-center justify-center rounded-xl border border-[var(--brand-blue)] px-6 py-3 text-[var(--brand-blue)] transition hover:bg-white"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}