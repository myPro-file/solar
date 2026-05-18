export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-solar-green/10 bg-solar-green px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-solar-amber/20 text-solar-amber">
              ☀
            </span>
            <span className="font-bold text-white">Solar Home Solutions</span>
          </div>

          <p className="text-center text-sm text-green-200">
            Residential solar consultations &amp; installations
          </p>

          <a
            href="#consultation"
            className="rounded-full bg-solar-amber px-5 py-2 text-sm font-semibold text-solar-green transition-colors hover:bg-solar-amber/90"
          >
            Book Consultation
          </a>
        </div>

        <p className="mt-8 text-center text-xs text-green-300/60">
          © {year} Solar Home Solutions. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
