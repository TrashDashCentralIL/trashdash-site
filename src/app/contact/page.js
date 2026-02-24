import CopyButton from "../components/CopyButton";

export default function Contact() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
  <div className="max-w-4xl mx-auto px-6 py-24 text-left"></div>
      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-[var(--brand-blue)] md:text-5xl">
          Contact TrashDash
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
          Text a photo for the fastest quote. Same-day pickups available when possible.
        </p>

        {/* Phone + Copy */}
        <div className="mt-10">
          <div className="flex items-center justify-center">
            <a
              href="tel:+13098688265"
              className="block text-3xl font-semibold tracking-wide text-[var(--brand-blue)] transition hover:opacity-80 md:text-4xl"
            >
              309 868 8265
            </a>

            <CopyButton value="3098688265" label="Copy" />
          </div>

          <p className="mt-2 text-sm text-gray-500">Call or text anytime</p>
        </div>

        {/* Email + Copy */}
        <div className="mt-6">
          <div className="flex items-center justify-center">
            <a
              href="mailto:contact@trashdashcentralillinois.com"
              className="text-lg text-gray-600 transition hover:text-[var(--brand-blue)] md:text-xl"
            >
              contact@trashdashcentralillinois.com
            </a>

            <CopyButton
              value="contact@trashdashcentralillinois.com"
              label="Copy"
            />
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="sms:+13098688265"
            className="inline-flex w-full items-center justify-center rounded-xl bg-[var(--brand-blue)] px-6 py-3 text-white shadow-sm transition hover:bg-[var(--brand-blue-light)] sm:w-auto"
          >
            Text a Photo
          </a>

          <a
            href="tel:+13098688265"
            className="inline-flex w-full items-center justify-center rounded-xl border border-[var(--brand-blue)] px-6 py-3 text-[var(--brand-blue)] transition hover:bg-gray-50 sm:w-auto"
          >
            Call Now
          </a>
        </div>
      </section>
    </main>
  );
}