import { CTABanner } from "@/components/site/CTABanner";
import { Linkedin, Twitter } from "lucide-react";

const team = [
  { name: "Arjun Sharma", role: "CEO & Founder", dept: "Leadership", initials: "AS" },
  { name: "Priya Verma", role: "CTO", dept: "Technology", initials: "PV" },
  { name: "Rohit Gupta", role: "Lead Frontend Dev", dept: "Engineering", initials: "RG" },
  { name: "Neha Singh", role: "UI/UX Lead", dept: "Design", initials: "NS" },
  { name: "Vikram Patel", role: "Backend Architect", dept: "Engineering", initials: "VP" },
  { name: "Ananya Joshi", role: "Project Manager", dept: "Management", initials: "AJ" },
  { name: "Karan Mehta", role: "DevOps Engineer", dept: "Infrastructure", initials: "KM" },
  { name: "Deepika Rao", role: "AI/ML Engineer", dept: "AI", initials: "DR" },
];

export default function TeamPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-gray-50 to-white py-16 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <span className="inline-block rounded-full border border-red-200 bg-red-50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-red-700 mb-4">
            Our Team
          </span>
          <h1 className="text-4xl font-extrabold sm:text-5xl">
            Meet The <span className="text-red-700">Experts</span>
          </h1>
          <p className="mt-4 text-lg text-gray-500">
            30+ passionate professionals dedicated to building exceptional digital products.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <div
              key={m.name}
              className="group rounded-2xl border border-border bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all text-center"
            >
              <div className="mx-auto mb-4 grid h-20 w-20 place-items-center rounded-full bg-red-100 text-red-700 text-2xl font-extrabold">
                {m.initials}
              </div>
              <h3 className="font-bold group-hover:text-red-700 transition-colors">{m.name}</h3>
              <p className="text-sm text-red-700 font-medium mt-0.5">{m.role}</p>
              <span className="mt-1 inline-block rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                {m.dept}
              </span>
              <div className="mt-4 flex justify-center gap-2">
                {[Linkedin, Twitter].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="grid h-8 w-8 place-items-center rounded-md border border-border hover:bg-red-700 hover:text-white hover:border-red-700 transition-colors"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
