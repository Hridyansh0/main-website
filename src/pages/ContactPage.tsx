import { useState } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div>
      <section className="bg-gradient-to-br from-gray-50 to-white py-16 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <span className="inline-block rounded-full border border-red-200 bg-red-50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-red-700 mb-4">
            Contact Us
          </span>
          <h1 className="text-4xl font-extrabold sm:text-5xl">
            Let's <span className="text-red-700">Talk</span>
          </h1>
          <p className="mt-4 text-lg text-gray-500">
            Have a project in mind? We'd love to hear from you. Drop us a message and we'll get back within 24 hours.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Get In Touch</h2>
            <div className="space-y-6">
              {[
                { icon: Phone, label: "Phone", value: "+91 87502 00899", href: "tel:+918750200899" },
                { icon: Mail, label: "Email", value: "deific.solution@hotmail.com", href: "mailto:deific.solution@hotmail.com" },
                { icon: MapPin, label: "Address", value: "8th Floor A1/4, Lakhanpur, Khyora, Kanpur, UP 208024", href: "#" },
                { icon: Clock, label: "Hours", value: "Mon–Sat: 9:00 AM – 7:00 PM IST", href: "#" },
              ].map((item) => (
                <div key={item.label} className="flex gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-red-50">
                    <item.icon className="h-5 w-5 text-red-700" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-500">{item.label}</p>
                    <a href={item.href} className="font-medium hover:text-red-700 transition-colors">
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-border bg-white p-8 shadow-sm">
            {submitted ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">✅</div>
                <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                <p className="text-muted-foreground">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <h2 className="text-xl font-bold mb-6">Send a Message</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-sm font-medium mb-1 block">First Name</label>
                    <input
                      type="text"
                      placeholder="Rahul"
                      className="w-full rounded-lg border border-input px-3 py-2.5 text-sm outline-none focus:border-red-700"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Last Name</label>
                    <input
                      type="text"
                      placeholder="Sharma"
                      className="w-full rounded-lg border border-input px-3 py-2.5 text-sm outline-none focus:border-red-700"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Email</label>
                  <input
                    type="email"
                    placeholder="rahul@company.com"
                    className="w-full rounded-lg border border-input px-3 py-2.5 text-sm outline-none focus:border-red-700"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Phone</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full rounded-lg border border-input px-3 py-2.5 text-sm outline-none focus:border-red-700"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Service Needed</label>
                  <select className="w-full rounded-lg border border-input px-3 py-2.5 text-sm outline-none focus:border-red-700 bg-white">
                    <option value="">Select a service</option>
                    <option>Web Development</option>
                    <option>Mobile App</option>
                    <option>UI/UX Design</option>
                    <option>AI Solutions</option>
                    <option>Cloud & DevOps</option>
                    <option>Digital Marketing</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your project..."
                    className="w-full rounded-lg border border-input px-3 py-2.5 text-sm outline-none focus:border-red-700 resize-none"
                  />
                </div>
                <button
                  onClick={() => setSubmitted(true)}
                  className="w-full rounded-lg py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
                  style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-glow)" }}
                >
                  Send Message →
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
