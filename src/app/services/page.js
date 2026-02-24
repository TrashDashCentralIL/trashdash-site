export default function Services() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h1 className="text-4xl font-bold tracking-tight text-[var(--brand-blue)] md:text-5xl">
          Services
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-600">
          Fast junk removal for homeowners, landlords, and small businesses across Central Illinois.
          Text a photo for a quick quote.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Furniture & mattresses", "Couches, beds, dressers, tables, and more."],
            ["Appliances", "Washers, dryers, fridges (case-by-case), stoves."],
            ["Garage cleanouts", "One-time cleanouts or load-outs for moves."],
            ["Basement cleanouts", "Old boxes, furniture, general junk."],
            ["Yard debris", "Branches, bags, storm debris, light haul-offs."],
            ["Estate cleanouts", "Respectful, efficient clear-outs."],
            ["Rental cleanouts", "Turnovers, eviction cleanouts, investor jobs."],
            ["Construction debris", "Drywall, lumber, flooring (no hazmat)."],
            ["Light demo", "Small tear-downs (case-by-case)."],
          ].map(([title, desc]) => (
            <div key={title} className="rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-[var(--brand-blue)]">{title}</h2>
              <p className="mt-2 text-sm text-gray-600">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-gray-200 bg-gray-50 p-8">
          <h3 className="text-xl font-semibold text-[var(--brand-blue)]">Not sure if we take it?</h3>
          <p className="mt-2 text-sm text-gray-600">
            Send a photo and we’ll tell you quickly.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="sms:+13098688265"
              className="inline-flex items-center justify-center rounded-xl bg-[var(--brand-blue)] px-6 py-3 text-white shadow-sm transition hover:bg-[var(--brand-blue-light)]"
            >
              Text a Photo
            </a>
            <a
              href="tel:+13098688265"
              className="inline-flex items-center justify-center rounded-xl border border-[var(--brand-blue)] px-6 py-3 text-[var(--brand-blue)] transition hover:bg-white"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}