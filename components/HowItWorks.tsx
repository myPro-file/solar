const steps = [
  {
    step: "01",
    title: "Book a Consultation",
    description:
      "Fill out our quick form and pick a date that works for you. We'll confirm within 24 hours.",
  },
  {
    step: "02",
    title: "Free Site Visit",
    description:
      "Our solar expert visits your home, assesses your roof, and reviews your energy usage.",
  },
  {
    step: "03",
    title: "Custom Quote",
    description:
      "Receive a tailored solar plan with transparent pricing, savings estimate, and financing options.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-white px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-solar-green sm:text-4xl">
            How it works
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-solar-green/70">
            Three simple steps from consultation to solar-powered home.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {steps.map((item, index) => (
            <div key={item.step} className="relative text-center md:text-left">
              {index < steps.length - 1 && (
                <div className="absolute left-1/2 top-8 hidden h-0.5 w-full bg-solar-amber/30 md:block" />
              )}
              <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-solar-green text-xl font-bold text-solar-amber md:mx-0">
                {item.step}
              </div>
              <h3 className="mt-6 text-xl font-semibold text-solar-green">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-solar-green/70">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
