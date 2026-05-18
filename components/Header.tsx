"use client";

const navLinks = [
  { href: "#benefits", label: "Benefits" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#consultation", label: "Book Consultation" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-solar-green/10 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-solar-green text-lg text-solar-amber">
            ☀
          </span>
          <span className="text-lg font-bold tracking-tight text-solar-green">
            Solar Home Solutions
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-solar-green/80 transition-colors hover:text-solar-green"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#consultation"
            className="rounded-full bg-solar-amber px-5 py-2 text-sm font-semibold text-solar-green transition-colors hover:bg-solar-amber/90"
          >
            Free Consultation
          </a>
        </nav>

        <a
          href="#consultation"
          className="rounded-full bg-solar-amber px-4 py-2 text-sm font-semibold text-solar-green md:hidden"
        >
          Book Now
        </a>
      </div>
    </header>
  );
}
