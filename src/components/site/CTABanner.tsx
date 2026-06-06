import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function CTABanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div
        className="relative overflow-hidden rounded-3xl px-8 py-14 text-white"
        style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-glow)" }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, white, transparent 50%), radial-gradient(circle at 80% 80%, white, transparent 50%)",
          }}
        />
        <div className="relative grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <div>
            <h3 className="text-3xl font-bold sm:text-4xl">Ready to start your digital transformation?</h3>
            <p className="mt-3 text-white/90 max-w-xl">
              Let's discuss your project. Get a free consultation from our experts and a no-obligation proposal.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-red-700 shadow-lg transition-transform hover:scale-105"
            >
              Get Free Consultation <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="tel:+918750200899"
              className="inline-flex items-center rounded-md border border-white/40 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
            >
              Call +91 87502 00899
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
