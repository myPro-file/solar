import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import HowItWorks from "@/components/HowItWorks";
import ConsultationForm from "@/components/ConsultationForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <HowItWorks />

        <section
          id="consultation"
          className="bg-cream px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-solar-green sm:text-4xl">
                Book your free consultation
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-solar-green/70">
                Tell us about your home and we&apos;ll schedule a visit at your
                convenience. No obligation, no pressure.
              </p>
            </div>

            <div className="mt-12 rounded-2xl border border-solar-green/10 bg-white p-6 shadow-sm sm:p-10">
              <ConsultationForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
