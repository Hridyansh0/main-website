import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CTABanner } from "@/components/site/CTABanner";
import { SectionHeading } from "@/components/site/SectionHeading";

const services = [
  {
    icon: "🌐",
    title: "Web Development",
    desc: "From landing pages to complex enterprise web apps. We build with React, Next.js, Vue, Node.js, Django, and more.",
    features: ["Custom Web Apps", "E-commerce Platforms", "CMS Development", "API Integration"],
  },
  {
    icon: "📱",
    title: "Mobile App Development",
    desc: "Native iOS & Android apps and cross-platform solutions using React Native and Flutter.",
    features: ["iOS Development", "Android Development", "React Native", "Flutter"],
  },
  {
    icon: "🎨",
    title: "UI/UX Design",
    desc: "Beautiful, user-centered designs that convert visitors into customers. Figma, Adobe XD prototyping.",
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
  },
  {
    icon: "🤖",
    title: "AI & ML Solutions",
    desc: "Intelligent automation, chatbots, recommendation engines, and data analytics powered by AI.",
    features: ["Chatbot Development", "ML Models", "Data Analytics", "Process Automation"],
  },
  {
    icon: "☁️",
    title: "Cloud & DevOps",
    desc: "AWS, GCP, Azure cloud architecture and CI/CD pipelines for scalable, reliable deployments.",
    features: ["Cloud Migration", "Docker & Kubernetes", "CI/CD Setup", "Infrastructure as Code"],
  },
  {
    icon: "📊",
    title: "Digital Marketing",
    desc: "SEO, SEM, social media, and content strategies to grow your digital presence and revenue.",
    features: ["SEO Optimization", "Google Ads", "Social Media", "Content Marketing"],
  },
  {
    icon: "🔒",
    title: "Cybersecurity",
    desc: "Protect your digital assets with penetration testing, security audits, and compliance consulting.",
    features: ["Security Audits", "Penetration Testing", "Compliance", "Data Protection"],
  },
  {
    icon: "📈",
    title: "Business Analytics",
    desc: "Turn your data into actionable insights with custom dashboards and reporting solutions.",
    features: ["BI Dashboards", "Data Visualization", "KPI Tracking", "Custom Reports"],
  },
];

export default function ServicesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-16 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <span className="inline-block rounded-full border border-red-200 bg-red-50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-red-700 mb-4">
            Our Services
          </span>
          <h1 className="text-4xl font-extrabold sm:text-5xl">
            End-to-End <span className="text-red-700">Digital Solutions</span>
          </h1>
          <p className="mt-4 text-lg text-gray-500">
            From concept to deployment, we offer comprehensive technology services to accelerate your digital journey.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((s) => (
            <div
              key={s.title}
              className="group rounded-2xl border border-border bg-white p-6 shadow-sm hover:shadow-md hover:border-red-200 hover:-translate-y-1 transition-all"
            >
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="font-bold text-lg group-hover:text-red-700 transition-colors mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{s.desc}</p>
              <ul className="space-y-1">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-gray-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-700 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-red-700 hover:gap-2 transition-all"
              >
                Get Started <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
