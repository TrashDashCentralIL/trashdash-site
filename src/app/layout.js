import "./globals.css";
import Image from "next/image";

export const metadata = {
  title: "TrashDash Central Illinois",
  description: "Fast junk removal in Central Illinois. Text a photo for a quote.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        <header className="border-b border-gray-200 bg-white shadow-sm">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <div className="flex items-center">
  <Image
  src="/logo.png"
  alt="TrashDash Logo"
  width={700}
  height={260}
  priority
  className="h-32 w-auto md:h-36"
/>
</div>

            <nav className="hidden gap-6 text-sm font-medium md:flex">
              <a href="/" className="hover:text-gray-600">Home</a>
              <a href="/services" className="hover:text-gray-600">Services</a>
              <a href="/commercial" className="hover:text-gray-600">Commercial</a>
              <a href="/contact" className="hover:text-gray-600">Contact</a>
            </nav>

            <a
              href="tel:+13098688265"
              className="hidden rounded-lg bg-[var(--brand-blue)] px-4 py-2 text-sm text-white hover:bg-[var(--brand-blue-light)] md:inline-block"
            >
              Call Now
            </a>
          </div>
        </header>

        {/* Page content */}
        <div className="pb-24 md:pb-0">{children}</div>

        {/* Sticky mobile CTA */}
        <div className="fixed bottom-0 left-0 right-0 border-t border-gray-200 bg-white p-4 md:hidden">
          <div className="mx-auto flex max-w-6xl gap-3">
            <a
              href="sms:+13098688265"
              className="flex-1 rounded-lg bg-[var(--brand-blue)] py-3 text-center text-white hover:bg-[var(--brand-blue-light)]"
            >
              Text for Quote
            </a>
            <a
              href="tel:+13098688265"
              className="flex-1 rounded-lg border border-[var(--brand-blue)] py-3 text-center text-[var(--brand-blue)] hover:bg-gray-50"
            >
              Call
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}