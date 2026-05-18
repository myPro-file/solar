const benefits = [
  {
    icon: "💰",
    title: "Lower Electricity Bills",
    description:
      "Generate your own power and cut monthly utility costs by up to 40% with a system sized for your home.",
  },
  {
    icon: "🌱",
    title: "Clean, Renewable Energy",
    description:
      "Reduce your carbon footprint and contribute to a healthier planet with zero-emission solar power.",
  },
  {
    icon: "🏠",
    title: "Increase Home Value",
    description:
      "Solar installations are proven to boost property value and appeal to eco-conscious buyers.",
  },
  {
    icon: "🔧",
    title: "Expert Installation",
    description:
      "Our certified technicians handle everything from design to installation with 25-year warranties.",
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="bg-cream px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-solar-green sm:text-4xl">
            Why go solar?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-solar-green/70">
            Join hundreds of homeowners who have made the switch to clean,
            affordable energy.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="group rounded-2xl border border-solar-green/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <span className="text-3xl" role="img" aria-hidden="true">
                {benefit.icon}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-solar-green">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-solar-green/70">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
