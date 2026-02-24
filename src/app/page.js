export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <section className="mx-auto max-w-6xl px-6 py-24 text-center">
        <p className="text-sm font-medium tracking-wide text-gray-500">
          TrashDash Central Illinois
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">
          Fast Junk Removal in Central Illinois
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
          Locally owned and operated. Upfront pricing. Same-day pickups when available.
          Minimum pickup starts at{" "}
          <span className="font-semibold text-[var(--brand-orange)]">$65</span>.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="sms:+13098688265"
            className="inline-flex w-full items-center justify-center rounded-xl bg-[var(--brand-blue)] px-6 py-3 text-white shadow-sm transition hover:bg-[var(--brand-blue-light)] sm:w-auto"
          >
            Text a Photo for a Quote
          </a>

          <a
            href="tel:+13098688265"
            className="inline-flex w-full items-center justify-center rounded-xl border border-[var(--brand-blue)] px-6 py-3 text-[var(--brand-blue)] transition hover:bg-gray-50 sm:w-auto"
          >
            Call Now
          </a>
        </div>

        {/* Bigger phone + email (premium) */}
        <div className="mt-10 space-y-3 text-center">
          <a
            href="tel:+13098688265"
            className="block text-2xl font-semibold tracking-wide text-[var(--brand-blue)] transition hover:opacity-80 md:text-3xl"
          >
            309 868 8265
          </a>

          <a
            href="mailto:contact@trashdashcentralillinois.com"
            className="block text-lg text-gray-600 transition hover:text-[var(--brand-blue)] md:text-xl"
          >
            contact@trashdashcentralillinois.com
          </a>
        </div>

        <div className="mt-16 grid gap-6 text-left sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-[var(--brand-blue)]">
              Fast response
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Text a photo and we’ll get you a quote quickly.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-[var(--brand-blue)]">
              Upfront pricing
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Clear minimums, no surprises, and honest quotes.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-[var(--brand-blue)]">
              Residential + Business
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Home pickups, rental cleanouts, and investor/contractor jobs.
            </p>
          </div>
        </div>

        <div className="mt-16 rounded-2xl border border-gray-200 bg-gray-50 p-8 text-left">
          <h3 className="text-xl font-semibold text-[var(--brand-blue)]">
            What we haul
          </h3>

          <div className="mt-6 grid gap-3 text-sm text-gray-700 sm:grid-cols-2 lg:grid-cols-3">
            <p>• Furniture & mattresses</p>
            <p>• Appliances</p>
            <p>• Garage cleanouts</p>
            <p>• Basement cleanouts</p>
            <p>• Yard debris</p>
            <p>• Estate cleanouts</p>
            <p>• Rental cleanouts</p>
            <p>• Light demo (case-by-case)</p>
            <p>• Business pickups</p>
          </div>

          <p className="mt-6 text-sm text-gray-600">
            For bigger cleanouts, send photos and we’ll quote it fast.
          </p>
        </div>
      </section>
    </main>
  );
}