export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-solar-green px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-solar-amber/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-60 w-60 rounded-full bg-solar-amber/10 blur-2xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="mb-4 inline-block rounded-full bg-solar-amber/20 px-4 py-1 text-sm font-medium text-solar-amber">
            Free home consultation — no obligation
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Power your home with{" "}
            <span className="text-solar-amber">clean solar energy</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-green-100 sm:text-xl">
            Lower your electricity bills, increase your property value, and
            reduce your carbon footprint. Our experts will design a custom
            solar solution for your home.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#consultation"
              className="inline-flex items-center justify-center rounded-full bg-solar-amber px-8 py-4 text-base font-semibold text-solar-green transition-colors hover:bg-solar-amber/90"
            >
              Book Free Consultation
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-full border-2 border-green-200/40 px-8 py-4 text-base font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              See How It Works
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {[
            { value: "40%", label: "Avg. bill reduction" },
            { value: "25yr", label: "Panel warranty" },
            { value: "500+", label: "Homes powered" },
            { value: "4.9★", label: "Customer rating" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-green-400/20 bg-white/5 px-4 py-5 text-center backdrop-blur-sm"
            >
              <p className="text-2xl font-bold text-solar-amber sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-green-100">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
