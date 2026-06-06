import { CTABanner } from "@/components/site/CTABanner";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Counter } from "@/components/site/Counter";
import officeImg from "@/assets/my_office.png";

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block rounded-full border border-red-200 bg-red-50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-red-700 mb-4">
                About Us
              </span>
              <h1 className="text-4xl font-extrabold sm:text-5xl">
                Building Digital Future <span className="text-red-700">Since 2016</span>
              </h1>
              <p className="mt-6 text-lg text-gray-500">
                Deific Digital is a premier IT solutions company headquartered in Kanpur, India. We specialize in
                crafting powerful digital products for startups, SMEs, and enterprises across the globe.
              </p>
              <p className="mt-4 text-gray-500">
                With a team of 30+ passionate developers, designers, and strategists, we've successfully delivered
                120+ projects across 20+ countries, earning a 98% client satisfaction rate.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img src={officeImg} alt="Deific Digital Team" className="w-full h-auto object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-red-700 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {[
              { to: 550, suffix: "+", label: "Happy Clients" },
              { to: 120, suffix: "+", label: "Projects Done" },
              { to: 30, suffix: "+", label: "Team Members" },
              { to: 8, suffix: "+", label: "Years of Excellence" },
            ].map((s) => (
              <div key={s.label} className="text-center text-white">
                <p className="text-4xl font-extrabold">
                  <Counter to={s.to} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-sm text-red-100">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading label="Our Purpose" title="Mission & Vision" highlight="Vision" />
        <div className="grid gap-8 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-white p-8 shadow-sm">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-bold mb-3">Our Mission</h3>
            <p className="text-muted-foreground">
              To empower businesses with cutting-edge technology solutions that drive growth, efficiency, and
              innovation in the digital age. We are committed to delivering exceptional quality while building
              lasting partnerships with our clients.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-white p-8 shadow-sm">
            <div className="text-4xl mb-4">🔭</div>
            <h3 className="text-xl font-bold mb-3">Our Vision</h3>
            <p className="text-muted-foreground">
              To be the most trusted technology partner for businesses worldwide, known for our technical
              excellence, innovation, and commitment to client success. We envision a world where every business
              can leverage the power of technology.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading label="Our DNA" title="Core Values" highlight="Values" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "⚡", title: "Innovation", desc: "Always exploring new technologies and approaches." },
              { icon: "🤝", title: "Integrity", desc: "Transparent, honest relationships with every client." },
              { icon: "🏆", title: "Excellence", desc: "Uncompromising quality in every deliverable." },
              { icon: "🚀", title: "Growth", desc: "Continuous learning and improvement mindset." },
            ].map((v) => (
              <div key={v.title} className="rounded-2xl border border-border bg-white p-6 text-center shadow-sm">
                <div className="text-4xl mb-3">{v.icon}</div>
                <h3 className="font-bold mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
