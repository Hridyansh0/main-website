import { CTABanner } from "@/components/site/CTABanner";
import { Link } from "react-router-dom";
import { MapPin, Clock, ArrowRight } from "lucide-react";

const jobs = [
  { title: "Senior React Developer", type: "Full-time", location: "Kanpur / Remote", dept: "Engineering" },
  { title: "Flutter Developer", type: "Full-time", location: "Kanpur / Remote", dept: "Mobile" },
  { title: "UI/UX Designer", type: "Full-time", location: "Kanpur", dept: "Design" },
  { title: "DevOps Engineer", type: "Full-time", location: "Remote", dept: "Infrastructure" },
  { title: "Business Development Executive", type: "Full-time", location: "Kanpur", dept: "Sales" },
  { title: "AI/ML Intern", type: "Internship", location: "Kanpur / Remote", dept: "AI" },
];

export default function CareersPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-gray-50 to-white py-16 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <span className="inline-block rounded-full border border-red-200 bg-red-50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-red-700 mb-4">
            Careers
          </span>
          <h1 className="text-4xl font-extrabold sm:text-5xl">
            Join Our <span className="text-red-700">Growing Team</span>
          </h1>
          <p className="mt-4 text-lg text-gray-500">
            Build your career with one of India's fastest-growing IT companies. We're always looking for talented people.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-4">
          {jobs.map((job) => (
            <div
              key={job.title}
              className="group rounded-2xl border border-border bg-white p-6 shadow-sm hover:shadow-md hover:border-red-200 transition-all flex items-center justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="inline-block rounded-full bg-red-50 text-red-700 text-xs font-semibold px-3 py-1">
                    {job.dept}
                  </span>
                  <span className="inline-block rounded-full bg-gray-100 text-gray-600 text-xs px-3 py-1">
                    {job.type}
                  </span>
                </div>
                <h3 className="font-bold text-lg group-hover:text-red-700 transition-colors">{job.title}</h3>
                <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {job.type}
                  </span>
                </div>
              </div>
              <Link
                to="/contact"
                className="hidden sm:inline-flex items-center gap-2 rounded-md bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800 transition-colors"
              >
                Apply <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
