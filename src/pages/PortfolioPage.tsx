import { CTABanner } from "@/components/site/CTABanner";
import { SectionHeading } from "@/components/site/SectionHeading";

const projects = [
  { title: "FinTech Dashboard", category: "Web Development", tech: "React, Node.js, PostgreSQL", img: "💹" },
  { title: "Healthcare Mobile App", category: "Mobile App", tech: "React Native, Firebase", img: "🏥" },
  { title: "E-Commerce Platform", category: "Web Development", tech: "Next.js, Stripe, MongoDB", img: "🛒" },
  { title: "AI Chatbot System", category: "AI Solutions", tech: "Python, OpenAI, FastAPI", img: "🤖" },
  { title: "EdTech Platform", category: "Web Development", tech: "Vue.js, Django, AWS", img: "📚" },
  { title: "Logistics Tracker", category: "Mobile App", tech: "Flutter, Google Maps API", img: "🚚" },
];

export default function PortfolioPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-gray-50 to-white py-16 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <span className="inline-block rounded-full border border-red-200 bg-red-50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-red-700 mb-4">
            Portfolio
          </span>
          <h1 className="text-4xl font-extrabold sm:text-5xl">
            Our <span className="text-red-700">Work & Projects</span>
          </h1>
          <p className="mt-4 text-lg text-gray-500">120+ projects delivered across industries and technologies.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <div
              key={p.title}
              className="group rounded-2xl border border-border bg-white overflow-hidden shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
            >
              <div className="h-48 bg-red-50 flex items-center justify-center text-7xl">{p.img}</div>
              <div className="p-6">
                <span className="inline-block rounded-full bg-red-50 text-red-700 text-xs font-semibold px-3 py-1 mb-2">
                  {p.category}
                </span>
                <h3 className="font-bold text-lg group-hover:text-red-700 transition-colors">{p.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{p.tech}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
