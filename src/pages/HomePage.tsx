// // // // import { Link } from "react-router-dom";
// // // // import { ArrowRight, Star, Shield, Zap, Users, Globe, Award, ChevronRight } from "lucide-react";
// // // // import { Counter } from "@/components/site/Counter";
// // // // import { CTABanner } from "@/components/site/CTABanner";
// // // // import { SectionHeading } from "@/components/site/SectionHeading";
// // // // import officeImg from "@/assets/my_office.png";

// // // // const services = [
// // // //   { icon: "🌐", title: "Web Development", desc: "Custom, scalable web apps built with latest technologies." },
// // // //   { icon: "📱", title: "Mobile Apps", desc: "Native & cross-platform apps for iOS and Android." },
// // // //   { icon: "🎨", title: "UI/UX Design", desc: "Intuitive, beautiful interfaces that users love." },
// // // //   { icon: "🤖", title: "AI Solutions", desc: "Smart automation and AI-driven business solutions." },
// // // //   { icon: "☁️", title: "Cloud & DevOps", desc: "Scalable cloud infrastructure and CI/CD pipelines." },
// // // //   { icon: "📊", title: "Digital Marketing", desc: "Data-driven strategies to grow your online presence." },
// // // // ];

// // // // const testimonials = [
// // // //   {
// // // //     name: "Rajesh Kumar",
// // // //     role: "CEO, TechStartup India",
// // // //     text: "Deific Digital transformed our vision into reality. Outstanding quality and on-time delivery.",
// // // //     rating: 5,
// // // //   },
// // // //   {
// // // //     name: "Priya Sharma",
// // // //     role: "CTO, FinanceApp",
// // // //     text: "Their team's expertise in React and Node.js helped us scale from 1K to 100K users seamlessly.",
// // // //     rating: 5,
// // // //   },
// // // //   {
// // // //     name: "Amit Singh",
// // // //     role: "Founder, EduTech Platform",
// // // //     text: "Best IT partner we've ever worked with. Professional, responsive, and truly talented.",
// // // //     rating: 5,
// // // //   },
// // // // ];

// // // // export default function HomePage() {
// // // //   return (
// // // //     <div className="min-h-screen">
// // // //       {/* Hero Section */}
// // // //       <section className="relative overflow-hidden bg-white">
// // // //         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
// // // //           <div className="grid lg:grid-cols-2 gap-12 items-center">
// // // //             {/* Left: Text */}
// // // //             <div>
// // // //               <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-1.5 text-xs font-semibold text-red-700 mb-6">
// // // //                 <Star className="h-3 w-3 fill-red-700" />
// // // //                 TRUSTED BY 550+ BUSINESSES WORLDWIDE
// // // //               </div>
// // // //               <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
// // // //                 Leading{" "}
// // // //                 <span className="text-red-700">IT Solutions</span>
// // // //                 <br />
// // // //                 Company For
// // // //                 <br />
// // // //                 Digital
// // // //                 <br />
// // // //                 Transformation
// // // //               </h1>
// // // //               <p className="mt-6 text-lg text-gray-500 max-w-lg">
// // // //                 We help startups, businesses and enterprises build powerful digital products through
// // // //                 innovative technology solutions.
// // // //               </p>
// // // //               <div className="mt-8 flex flex-wrap gap-4">
// // // //                 <Link
// // // //                   to="/contact"
// // // //                   className="inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
// // // //                   style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-glow)" }}
// // // //                 >
// // // //                   Get Free Consultation <ArrowRight className="h-4 w-4" />
// // // //                 </Link>
// // // //                 <Link
// // // //                   to="/portfolio"
// // // //                   className="inline-flex items-center gap-2 rounded-md border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-700 hover:border-red-700 hover:text-red-700 transition-colors"
// // // //                 >
// // // //                   View Portfolio
// // // //                 </Link>
// // // //               </div>
// // // //             </div>

// // // //             {/* Right: Office Image */}
// // // //             <div className="relative">
// // // //               {/* Client satisfaction badge */}
// // // //               <div className="absolute top-4 right-4 z-10 bg-white rounded-xl shadow-lg px-4 py-3 border border-gray-100">
// // // //                 <p className="text-xs text-gray-500">Client satisfaction</p>
// // // //                 <p className="text-2xl font-extrabold text-red-700">98%</p>
// // // //               </div>
// // // //               <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-100">
// // // //                 <img
// // // //                   src={officeImg}
// // // //                   alt="Deific Digital Office – Our Team"
// // // //                   className="w-full h-auto object-cover"
// // // //                 />
// // // //               </div>
// // // //               {/* Team count badge */}
// // // //               <div className="absolute bottom-4 left-4 z-10 bg-white rounded-xl shadow-lg px-4 py-3 border border-gray-100 flex items-center gap-2">
// // // //                 <Users className="h-5 w-5 text-red-700" />
// // // //                 <div>
// // // //                   <p className="text-xs text-gray-500">Team Members</p>
// // // //                   <p className="text-lg font-bold text-gray-900">30+</p>
// // // //                 </div>
// // // //               </div>
// // // //             </div>
// // // //           </div>
// // // //         </div>
// // // //       </section>

// // // //       {/* Stats */}
// // // //       <section className="bg-gray-50 border-y border-border">
// // // //         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
// // // //           <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
// // // //             {[
// // // //               { to: 550, suffix: "+", label: "Clients Worldwide" },
// // // //               { to: 98, suffix: "%", label: "Client Satisfaction" },
// // // //               { to: 120, suffix: "+", label: "Projects Delivered" },
// // // //               { to: 8, suffix: "+", label: "Years Experience" },
// // // //             ].map((stat) => (
// // // //               <div key={stat.label} className="text-center">
// // // //                 <p className="text-4xl font-extrabold text-red-700">
// // // //                   <Counter to={stat.to} suffix={stat.suffix} />
// // // //                 </p>
// // // //                 <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
// // // //               </div>
// // // //             ))}
// // // //           </div>
// // // //         </div>
// // // //       </section>

// // // //       {/* Services */}
// // // //       <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
// // // //         <SectionHeading
// // // //           label="What We Do"
// // // //           title="Our Core Services"
// // // //           highlight="Core Services"
// // // //           description="End-to-end digital solutions tailored for your business needs."
// // // //         />
// // // //         <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
// // // //           {services.map((s) => (
// // // //             <div
// // // //               key={s.title}
// // // //               className="group rounded-2xl border border-border bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-red-200 hover:-translate-y-1"
// // // //             >
// // // //               <div className="text-4xl mb-4">{s.icon}</div>
// // // //               <h3 className="font-bold text-lg group-hover:text-red-700 transition-colors">{s.title}</h3>
// // // //               <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
// // // //               <Link
// // // //                 to="/services"
// // // //                 className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-red-700 hover:gap-2 transition-all"
// // // //               >
// // // //                 Learn more <ChevronRight className="h-4 w-4" />
// // // //               </Link>
// // // //             </div>
// // // //           ))}
// // // //         </div>
// // // //       </section>

// // // //       {/* Why Choose Us */}
// // // //       <section className="bg-gray-50 py-20">
// // // //         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
// // // //           <SectionHeading
// // // //             label="Why Deific Digital"
// // // //             title="Why Businesses Choose Us"
// // // //             highlight="Choose Us"
// // // //           />
// // // //           <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
// // // //             {[
// // // //               { icon: Shield, title: "Quality Assured", desc: "Every project undergoes rigorous QA testing before delivery." },
// // // //               { icon: Zap, title: "Fast Delivery", desc: "Agile methodology ensures on-time delivery without compromise." },
// // // //               { icon: Globe, title: "Global Reach", desc: "Serving clients across 20+ countries with 24/7 support." },
// // // //               { icon: Users, title: "Expert Team", desc: "30+ certified professionals with deep domain expertise." },
// // // //               { icon: Award, title: "Award Winning", desc: "Recognized by top industry bodies for innovation and quality." },
// // // //               { icon: Star, title: "5-Star Rated", desc: "Consistently rated 5 stars by our 550+ happy clients." },
// // // //             ].map((item) => (
// // // //               <div key={item.title} className="flex gap-4">
// // // //                 <div className="shrink-0 grid h-12 w-12 place-items-center rounded-xl bg-red-50">
// // // //                   <item.icon className="h-6 w-6 text-red-700" />
// // // //                 </div>
// // // //                 <div>
// // // //                   <h3 className="font-bold">{item.title}</h3>
// // // //                   <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
// // // //                 </div>
// // // //               </div>
// // // //             ))}
// // // //           </div>
// // // //         </div>
// // // //       </section>

// // // //       {/* Testimonials */}
// // // //       <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
// // // //         <SectionHeading
// // // //           label="Client Love"
// // // //           title="What Our Clients Say"
// // // //           highlight="Clients Say"
// // // //         />
// // // //         <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
// // // //           {testimonials.map((t) => (
// // // //             <div key={t.name} className="rounded-2xl border border-border bg-white p-6 shadow-sm">
// // // //               <div className="flex gap-1 mb-4">
// // // //                 {Array.from({ length: t.rating }).map((_, i) => (
// // // //                   <Star key={i} className="h-4 w-4 fill-red-700 text-red-700" />
// // // //                 ))}
// // // //               </div>
// // // //               <p className="text-sm text-muted-foreground leading-relaxed">"{t.text}"</p>
// // // //               <div className="mt-4 flex items-center gap-3">
// // // //                 <div className="grid h-10 w-10 place-items-center rounded-full bg-red-100 text-red-700 font-bold text-sm">
// // // //                   {t.name[0]}
// // // //                 </div>
// // // //                 <div>
// // // //                   <p className="font-semibold text-sm">{t.name}</p>
// // // //                   <p className="text-xs text-muted-foreground">{t.role}</p>
// // // //                 </div>
// // // //               </div>
// // // //             </div>
// // // //           ))}
// // // //         </div>
// // // //       </section>

// // // //       <CTABanner />
// // // //     </div>
// // // //   );
// // // // }
// // // import { Link } from "react-router-dom";
// // // import { ArrowRight, Star, Shield, Zap, Users, Globe, Award, ChevronRight } from "lucide-react";
// // // import { Counter } from "@/components/site/Counter";
// // // import { CTABanner } from "@/components/site/CTABanner";
// // // import { SectionHeading } from "@/components/site/SectionHeading";
// // // import officeImg from "@/assets/my_office.png";

// // // const services = [
// // //   { icon: "🌐", title: "Web Development", desc: "Custom, scalable web apps built with latest technologies." },
// // //   { icon: "📱", title: "Mobile Apps", desc: "Native & cross-platform apps for iOS and Android." },
// // //   { icon: "🎨", title: "UI/UX Design", desc: "Intuitive, beautiful interfaces that users love." },
// // //   { icon: "🤖", title: "AI Solutions", desc: "Smart automation and AI-driven business solutions." },
// // //   { icon: "☁️", title: "Cloud & DevOps", desc: "Scalable cloud infrastructure and CI/CD pipelines." },
// // //   { icon: "📊", title: "Digital Marketing", desc: "Data-driven strategies to grow your online presence." },
// // // ];

// // // const testimonials = [
// // //   {
// // //     name: "Rajesh Kumar",
// // //     role: "CEO, TechStartup India",
// // //     text: "Deific Digital transformed our vision into reality. Outstanding quality and on-time delivery.",
// // //     rating: 5,
// // //   },
// // //   {
// // //     name: "Priya Sharma",
// // //     role: "CTO, FinanceApp",
// // //     text: "Their team's expertise in React and Node.js helped us scale from 1K to 100K users seamlessly.",
// // //     rating: 5,
// // //   },
// // //   {
// // //     name: "Amit Singh",
// // //     role: "Founder, EduTech Platform",
// // //     text: "Best IT partner we've ever worked with. Professional, responsive, and truly talented.",
// // //     rating: 5,
// // //   },
// // // ];

// // // export default function HomePage() {
// // //   return (
// // //     <div className="min-h-screen">

// // //       {/* ═══════════════════════════════════════
// // //           HERO — Dark navy gradient, image right
// // //       ═══════════════════════════════════════ */}
// // //       <section
// // //         className="relative overflow-hidden"
// // //         style={{
// // //           background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 45%, #0f3460 100%)",
// // //           minHeight: "88vh",
// // //         }}
// // //       >
// // //         {/* Decorative blurred circles (same as Webixy) */}
// // //         <div
// // //           className="pointer-events-none absolute -left-16 top-16 h-56 w-56 rounded-full opacity-20"
// // //           style={{ background: "radial-gradient(circle, #374151, transparent)" }}
// // //         />
// // //         <div
// // //           className="pointer-events-none absolute left-1/3 top-1/4 h-36 w-36 rounded-full opacity-15"
// // //           style={{ background: "radial-gradient(circle, #4b5563, transparent)" }}
// // //         />
// // //         <div
// // //           className="pointer-events-none absolute left-1/2 bottom-1/3 h-24 w-24 rounded-full opacity-10"
// // //           style={{ background: "radial-gradient(circle, #6b7280, transparent)" }}
// // //         />

// // //         {/* Wave divider at bottom */}
// // //         <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none">
// // //           <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 sm:h-20">
// // //             <path
// // //               d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
// // //               fill="white"
// // //             />
// // //           </svg>
// // //         </div>

// // //         <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-28 lg:pt-24 lg:pb-36">
// // //           <div className="grid lg:grid-cols-2 gap-12 items-center">

// // //             {/* ── Left: Text ── */}
// // //             <div>
// // //               <div className="inline-flex items-center gap-2 rounded-full border border-red-400/30 bg-red-500/10 px-4 py-1.5 text-xs font-semibold text-red-300 mb-6">
// // //                 <Star className="h-3 w-3 fill-red-400 text-red-400" />
// // //                 TRUSTED BY 550+ BUSINESSES WORLDWIDE
// // //               </div>

// // //               <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-[52px] text-white">
// // //                 Best Web Design Company
// // //                 <br />
// // //                 <span className="text-red-400">and Website Developers</span>
// // //                 <br />
// // //                 Near You
// // //               </h1>

// // //               <p className="mt-6 text-base text-white/65 max-w-lg leading-relaxed">
// // //                 Deific Digital is the best international IT company with professional developers
// // //                 who provide our clients with high-quality app and web development services. We also
// // //                 provide digital marketing services such as social media marketing, email marketing,
// // //                 and more.
// // //               </p>

// // //               <div className="mt-8 flex flex-wrap gap-4">
// // //                 <Link
// // //                   to="/contact"
// // //                   className="inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold text-white transition-all hover:scale-105 hover:shadow-xl"
// // //                   style={{
// // //                     background: "linear-gradient(135deg, #e63946, #c1121f)",
// // //                     boxShadow: "0 8px 28px rgba(230,57,70,0.4)",
// // //                   }}
// // //                 >
// // //                   Get Free Consultation <ArrowRight className="h-4 w-4" />
// // //                 </Link>
// // //                 <Link
// // //                   to="/portfolio"
// // //                   className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3 text-sm font-bold text-white hover:bg-white/10 hover:border-white/40 transition-all"
// // //                 >
// // //                   Learn More
// // //                 </Link>
// // //               </div>

// // //               {/* Mini stats row */}
// // //               <div className="mt-10 flex flex-wrap gap-6">
// // //                 {[
// // //                   { value: "550+", label: "Clients" },
// // //                   { value: "98%", label: "Satisfaction" },
// // //                   { value: "8+", label: "Years" },
// // //                 ].map((s) => (
// // //                   <div key={s.label} className="flex items-center gap-2">
// // //                     <p className="text-2xl font-extrabold text-red-400">{s.value}</p>
// // //                     <p className="text-xs text-white/50 leading-tight">{s.label}</p>
// // //                   </div>
// // //                 ))}
// // //               </div>
// // //             </div>

// // //             {/* ── Right: Image in rounded circle container ── */}
// // //             <div className="relative flex justify-center lg:justify-end">
// // //               {/* Pink/blue wave blob behind image */}
// // //               <div
// // //                 className="absolute inset-0 rounded-full blur-3xl opacity-25 scale-90"
// // //                 style={{
// // //                   background:
// // //                     "radial-gradient(ellipse at center, #3b82f6 0%, #ec4899 60%, transparent 80%)",
// // //                 }}
// // //               />

// // //               {/* Main image — clipped into a large circle like Webixy */}
// // //               <div
// // //                 className="relative z-10 overflow-hidden"
// // //                 style={{
// // //                   width: "clamp(280px, 42vw, 520px)",
// // //                   height: "clamp(320px, 50vw, 600px)",
// // //                   borderRadius: "50% 50% 50% 50% / 45% 45% 55% 55%",
// // //                   boxShadow: "0 30px 80px rgba(0,0,0,0.45)",
// // //                 }}
// // //               >
// // //                 <img
// // //                   src={officeImg}
// // //                   alt="Deific Digital Office"
// // //                   className="w-full h-full object-cover object-center"
// // //                 />
// // //               </div>

// // //               {/* Floating badge — Client satisfaction */}
// // //               <div
// // //                 className="absolute top-6 right-4 lg:right-0 z-20 bg-white rounded-2xl shadow-2xl px-4 py-3 border border-gray-100"
// // //                 style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.15)" }}
// // //               >
// // //                 <p className="text-[11px] text-gray-400 font-medium">Client satisfaction</p>
// // //                 <p className="text-3xl font-black text-red-600 leading-none">98%</p>
// // //               </div>

// // //               {/* Floating badge — Team Members */}
// // //               <div
// // //                 className="absolute bottom-10 left-0 lg:-left-4 z-20 bg-white rounded-2xl shadow-2xl px-4 py-3 border border-gray-100 flex items-center gap-3"
// // //                 style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.15)" }}
// // //               >
// // //                 <div
// // //                   className="h-10 w-10 rounded-full grid place-items-center shrink-0"
// // //                   style={{ background: "linear-gradient(135deg, #e63946, #c1121f)" }}
// // //                 >
// // //                   <Users className="h-5 w-5 text-white" />
// // //                 </div>
// // //                 <div>
// // //                   <p className="text-[11px] text-gray-400 font-medium">Team Members</p>
// // //                   <p className="text-lg font-black text-gray-900 leading-none">30+</p>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* ═══════════════════════════
// // //           STATS BAR
// // //       ═══════════════════════════ */}
// // //       <section className="bg-gray-50 border-y border-border">
// // //         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
// // //           <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
// // //             {[
// // //               { to: 550, suffix: "+", label: "Clients Worldwide" },
// // //               { to: 98, suffix: "%", label: "Client Satisfaction" },
// // //               { to: 120, suffix: "+", label: "Projects Delivered" },
// // //               { to: 8, suffix: "+", label: "Years Experience" },
// // //             ].map((stat) => (
// // //               <div key={stat.label} className="text-center">
// // //                 <p className="text-4xl font-extrabold text-red-700">
// // //                   <Counter to={stat.to} suffix={stat.suffix} />
// // //                 </p>
// // //                 <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
// // //               </div>
// // //             ))}
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* ═══════════════════════════
// // //           SERVICES
// // //       ═══════════════════════════ */}
// // //       <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
// // //         <SectionHeading
// // //           label="What We Do"
// // //           title="Our Core Services"
// // //           highlight="Core Services"
// // //           description="End-to-end digital solutions tailored for your business needs."
// // //         />
// // //         <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
// // //           {services.map((s) => (
// // //             <div
// // //               key={s.title}
// // //               className="group rounded-2xl border border-border bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-red-200 hover:-translate-y-1"
// // //             >
// // //               <div className="text-4xl mb-4">{s.icon}</div>
// // //               <h3 className="font-bold text-lg group-hover:text-red-700 transition-colors">{s.title}</h3>
// // //               <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
// // //               <Link
// // //                 to="/services"
// // //                 className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-red-700 hover:gap-2 transition-all"
// // //               >
// // //                 Learn more <ChevronRight className="h-4 w-4" />
// // //               </Link>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       </section>

// // //       {/* ═══════════════════════════
// // //           WHY CHOOSE US
// // //       ═══════════════════════════ */}
// // //       <section className="bg-gray-50 py-20">
// // //         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
// // //           <SectionHeading
// // //             label="Why Deific Digital"
// // //             title="Why Businesses Choose Us"
// // //             highlight="Choose Us"
// // //           />
// // //           <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
// // //             {[
// // //               { icon: Shield, title: "Quality Assured", desc: "Every project undergoes rigorous QA testing before delivery." },
// // //               { icon: Zap, title: "Fast Delivery", desc: "Agile methodology ensures on-time delivery without compromise." },
// // //               { icon: Globe, title: "Global Reach", desc: "Serving clients across 20+ countries with 24/7 support." },
// // //               { icon: Users, title: "Expert Team", desc: "30+ certified professionals with deep domain expertise." },
// // //               { icon: Award, title: "Award Winning", desc: "Recognized by top industry bodies for innovation and quality." },
// // //               { icon: Star, title: "5-Star Rated", desc: "Consistently rated 5 stars by our 550+ happy clients." },
// // //             ].map((item) => (
// // //               <div key={item.title} className="flex gap-4">
// // //                 <div className="shrink-0 grid h-12 w-12 place-items-center rounded-xl bg-red-50">
// // //                   <item.icon className="h-6 w-6 text-red-700" />
// // //                 </div>
// // //                 <div>
// // //                   <h3 className="font-bold">{item.title}</h3>
// // //                   <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
// // //                 </div>
// // //               </div>
// // //             ))}
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* ═══════════════════════════
// // //           TESTIMONIALS
// // //       ═══════════════════════════ */}
// // //       <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
// // //         <SectionHeading
// // //           label="Client Love"
// // //           title="What Our Clients Say"
// // //           highlight="Clients Say"
// // //         />
// // //         <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
// // //           {testimonials.map((t) => (
// // //             <div key={t.name} className="rounded-2xl border border-border bg-white p-6 shadow-sm">
// // //               <div className="flex gap-1 mb-4">
// // //                 {Array.from({ length: t.rating }).map((_, i) => (
// // //                   <Star key={i} className="h-4 w-4 fill-red-700 text-red-700" />
// // //                 ))}
// // //               </div>
// // //               <p className="text-sm text-muted-foreground leading-relaxed">"{t.text}"</p>
// // //               <div className="mt-4 flex items-center gap-3">
// // //                 <div className="grid h-10 w-10 place-items-center rounded-full bg-red-100 text-red-700 font-bold text-sm">
// // //                   {t.name[0]}
// // //                 </div>
// // //                 <div>
// // //                   <p className="font-semibold text-sm">{t.name}</p>
// // //                   <p className="text-xs text-muted-foreground">{t.role}</p>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       </section>

// // //       <CTABanner />
// // //     </div>
// // //   );
// // // }

// // import { Link } from "react-router-dom";
// // import { ArrowRight, Star, Shield, Zap, Users, Globe, Award, ChevronRight, MessageSquare } from "lucide-react";
// // import { Counter } from "@/components/site/Counter";
// // import { CTABanner } from "@/components/site/CTABanner";
// // import { SectionHeading } from "@/components/site/SectionHeading";
// // import officeImg from "@/assets/my_office.png";

// // const services = [
// //   { icon: "🌐", title: "Web Development", desc: "Custom, scalable web apps built with latest technologies." },
// //   { icon: "📱", title: "Mobile Apps", desc: "Native & cross-platform apps for iOS and Android." },
// //   { icon: "🎨", title: "UI/UX Design", desc: "Intuitive, beautiful interfaces that users love." },
// //   { icon: "🤖", title: "AI Solutions", desc: "Smart automation and AI-driven business solutions." },
// //   { icon: "☁️", title: "Cloud & DevOps", desc: "Scalable cloud infrastructure and CI/CD pipelines." },
// //   { icon: "📊", title: "Digital Marketing", desc: "Data-driven strategies to grow your online presence." },
// // ];

// // const testimonials = [
// //   {
// //     name: "Rajesh Kumar",
// //     role: "CEO, TechStartup India",
// //     text: "Deific Digital transformed our vision into reality. Outstanding quality and on-time delivery.",
// //     rating: 5,
// //   },
// //   {
// //     name: "Priya Sharma",
// //     role: "CTO, FinanceApp",
// //     text: "Their team's expertise in React and Node.js helped us scale from 1K to 100K users seamlessly.",
// //     rating: 5,
// //   },
// //   {
// //     name: "Amit Singh",
// //     role: "Founder, EduTech Platform",
// //     text: "Best IT partner we've ever worked with. Professional, responsive, and truly talented.",
// //     rating: 5,
// //   },
// // ];

// // export default function HomePage() {
// //   return (
// //     <div className="min-h-screen">

// //       {/* ═══════════════════════════════════════════════════════
// //           HERO — Webixy style: organic blob/curve shape on right
// //           Image is clipped inside a flowing curved SVG path
// //           (NOT circle, NOT rectangle — organic wave shape)
// //       ═══════════════════════════════════════════════════════ */}
// //       <section
// //         className="relative overflow-hidden"
// //         style={{
// //           background: "linear-gradient(130deg, #111827 0%, #1a2744 45%, #1e3a6e 100%)",
// //           minHeight: "90vh",
// //         }}
// //       >
// //         {/* Subtle outline decorative circles (background depth) */}
// //         <div className="pointer-events-none absolute rounded-full" style={{ width: 300, height: 300, top: -110, left: -110, border: "1px solid rgba(255,255,255,0.06)" }} />
// //         <div className="pointer-events-none absolute rounded-full" style={{ width: 90, height: 90, top: 140, left: 220, border: "1px solid rgba(255,255,255,0.05)" }} />
// //         <div className="pointer-events-none absolute rounded-full" style={{ width: 52, height: 52, bottom: 160, left: 55, border: "1px solid rgba(255,255,255,0.06)" }} />
// //         <div className="pointer-events-none absolute rounded-full" style={{ width: 66, height: 66, top: "58%", left: "34%", border: "1px solid rgba(255,255,255,0.05)" }} />

// //         {/* White wave at very bottom */}
// //         <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none" style={{ zIndex: 6 }}>
// //           <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="w-full" style={{ height: 80 }}>
// //             <path d="M0,55 C480,95 960,15 1440,55 L1440,90 L0,90 Z" fill="white" />
// //           </svg>
// //         </div>

// //         {/* ── CONTENT GRID ── */}
// //         <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-36 lg:pt-24 lg:pb-44" style={{ zIndex: 5 }}>
// //           <div className="flex flex-col lg:flex-row items-center gap-0">

// //             {/* LEFT TEXT */}
// //             <div className="flex-1 max-w-xl lg:max-w-[52%] z-10">
// //               <div
// //                 className="inline-flex items-center gap-2 rounded-full mb-6 px-4 py-1.5 text-xs font-bold"
// //                 style={{
// //                   background: "rgba(230,57,70,0.15)",
// //                   border: "1px solid rgba(230,57,70,0.35)",
// //                   color: "#fca5a5",
// //                   letterSpacing: "0.05em",
// //                 }}
// //               >
// //                 <Star className="h-3 w-3 fill-red-400 text-red-400" />
// //                 TRUSTED BY 550+ BUSINESSES WORLDWIDE
// //               </div>

// //               <h1
// //                 className="font-black text-white"
// //                 style={{ fontSize: "clamp(28px, 3.5vw, 52px)", lineHeight: 1.16, marginBottom: 16 }}
// //               >
// //                 Best Web Design Company
// //                 <br />
// //                 and Website Developers
// //                 <br />
// //                 <span style={{ color: "#f87171" }}>Near You</span>
// //               </h1>

// //               <p style={{ color: "rgba(255,255,255,0.62)", fontSize: 15, lineHeight: 1.8, maxWidth: 420, marginBottom: 28 }}>
// //                 Deific Digital is the best international IT company with professional developers
// //                 providing high-quality app & web development and digital marketing services.
// //                 We are an experienced mobile app and website development company.
// //               </p>

// //               <div className="flex flex-wrap gap-3 mb-10">
// //                 <Link
// //                   to="/contact"
// //                   className="inline-flex items-center gap-2 rounded-full font-bold text-white text-sm transition-all hover:scale-105"
// //                   style={{
// //                     background: "linear-gradient(135deg, #e63946, #b91c1c)",
// //                     padding: "12px 28px",
// //                     boxShadow: "0 8px 28px rgba(230,57,70,0.38)",
// //                   }}
// //                 >
// //                   <MessageSquare className="h-4 w-4" />
// //                   Get Free Consultation
// //                 </Link>
// //                 <Link
// //                   to="/portfolio"
// //                   className="inline-flex items-center gap-2 rounded-full font-bold text-white text-sm transition-all hover:bg-white/10"
// //                   style={{
// //                     background: "rgba(255,255,255,0.09)",
// //                     border: "1.5px solid rgba(255,255,255,0.25)",
// //                     padding: "11px 28px",
// //                   }}
// //                 >
// //                   Learn More
// //                 </Link>
// //               </div>

// //               {/* Stats with vertical dividers */}
// //               <div className="flex items-center">
// //                 {[
// //                   { value: "550+", label: "Clients" },
// //                   { value: "98%", label: "Satisfaction" },
// //                   { value: "8+", label: "Years" },
// //                 ].map((s, i) => (
// //                   <div key={s.label} className="flex items-center">
// //                     {i > 0 && <div style={{ width: 1, height: 32, background: "rgba(255,255,255,0.15)", margin: "0 20px" }} />}
// //                     <div>
// //                       <div style={{ fontSize: 24, fontWeight: 900, color: "#f87171", lineHeight: 1 }}>{s.value}</div>
// //                       <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", fontWeight: 600, letterSpacing: "0.04em", marginTop: 3 }}>{s.label}</div>
// //                     </div>
// //                   </div>
// //                 ))}
// //               </div>
// //             </div>

// //             {/* RIGHT — Organic blob/wave shape with image inside (Webixy style) */}
// //             <div
// //               className="absolute right-0 top-0 bottom-0"
// //               style={{ width: "clamp(380px, 46%, 620px)", zIndex: 4 }}
// //             >
// //               {/* SVG blob clip shape — same flowing curve as Webixy screenshot */}
// //               <svg
// //                 style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
// //                 viewBox="0 0 480 780"
// //                 preserveAspectRatio="xMidYMid slice"
// //                 xmlns="http://www.w3.org/2000/svg"
// //               >
// //                 <defs>
// //                   <clipPath id="heroBlob">
// //                     {/*
// //                       This path creates the Webixy-style organic shape:
// //                       - right side is a straight vertical edge (flush to viewport right)
// //                       - left side has a flowing S-curve that goes in at the top,
// //                         out in the middle, and curves back at the bottom like the screenshot
// //                     */}
// //                     <path d="
// //                       M480,0 L480,780 L0,780
// //                       C0,780 60,700 70,580
// //                       C85,430 20,340 45,210
// //                       C70,90 160,0 260,0
// //                       Z
// //                     " />
// //                   </clipPath>
// //                   <linearGradient id="blobOverlay" x1="0%" y1="100%" x2="100%" y2="0%">
// //                     <stop offset="0%" stopColor="#ec4899" stopOpacity="0.55" />
// //                     <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.3" />
// //                     <stop offset="100%" stopColor="#1e3a6e" stopOpacity="0" />
// //                   </linearGradient>
// //                 </defs>

// //                 {/* Image rendered inside the blob clip */}
// //                 <image
// //                   href={officeImg}
// //                   x="0" y="0"
// //                   width="480" height="780"
// //                   preserveAspectRatio="xMidYMid slice"
// //                   clipPath="url(#heroBlob)"
// //                 />

// //                 {/* Pink-blue gradient overlay on top of image */}
// //                 <rect
// //                   x="0" y="0" width="480" height="780"
// //                   fill="url(#blobOverlay)"
// //                   clipPath="url(#heroBlob)"
// //                   opacity="0.45"
// //                 />

// //                 {/* Soft border along the blob curve */}
// //                 <path
// //                   d="M480,0 L480,780 L0,780 C0,780 60,700 70,580 C85,430 20,340 45,210 C70,90 160,0 260,0 Z"
// //                   fill="none"
// //                   stroke="rgba(255,255,255,0.1)"
// //                   strokeWidth="1.5"
// //                 />
// //               </svg>

// //               {/* Floating badge — 98% Client Satisfaction */}
// //               <div
// //                 className="absolute bg-white rounded-2xl flex items-center gap-3"
// //                 style={{
// //                   top: 36,
// //                   left: 28,
// //                   padding: "10px 16px",
// //                   boxShadow: "0 6px 24px rgba(0,0,0,0.2)",
// //                   zIndex: 10,
// //                 }}
// //               >
// //                 <div
// //                   className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0"
// //                   style={{ background: "#fef2f2" }}
// //                 >
// //                   <Award className="h-5 w-5" style={{ color: "#e63946" }} />
// //                 </div>
// //                 <div>
// //                   <div style={{ fontSize: 11, color: "#9ca3af", fontWeight: 600 }}>Client Satisfaction</div>
// //                   <div style={{ fontSize: 22, fontWeight: 900, color: "#e63946", lineHeight: 1.1 }}>98%</div>
// //                 </div>
// //               </div>

// //               {/* Floating badge — Team Members */}
// //               <div
// //                 className="absolute bg-white rounded-2xl flex items-center gap-3"
// //                 style={{
// //                   bottom: 140,
// //                   left: 18,
// //                   padding: "10px 16px",
// //                   boxShadow: "0 6px 24px rgba(0,0,0,0.2)",
// //                   zIndex: 10,
// //                 }}
// //               >
// //                 <div
// //                   className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0"
// //                   style={{ background: "linear-gradient(135deg, #e63946, #b91c1c)" }}
// //                 >
// //                   <Users className="h-5 w-5 text-white" />
// //                 </div>
// //                 <div>
// //                   <div style={{ fontSize: 11, color: "#9ca3af", fontWeight: 600 }}>Team Members</div>
// //                   <div style={{ fontSize: 20, fontWeight: 900, color: "#111", lineHeight: 1.1 }}>30+</div>
// //                 </div>
// //               </div>
// //             </div>

// //           </div>
// //         </div>
// //       </section>

// //       {/* STATS BAR */}
// //       <section className="bg-gray-50 border-y border-border">
// //         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
// //           <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
// //             {[
// //               { to: 550, suffix: "+", label: "Clients Worldwide" },
// //               { to: 98, suffix: "%", label: "Client Satisfaction" },
// //               { to: 120, suffix: "+", label: "Projects Delivered" },
// //               { to: 8, suffix: "+", label: "Years Experience" },
// //             ].map((stat) => (
// //               <div key={stat.label} className="text-center">
// //                 <p className="text-4xl font-extrabold text-red-700">
// //                   <Counter to={stat.to} suffix={stat.suffix} />
// //                 </p>
// //                 <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* SERVICES */}
// //       <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
// //         <SectionHeading label="What We Do" title="Our Core Services" highlight="Core Services" description="End-to-end digital solutions tailored for your business needs." />
// //         <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
// //           {services.map((s) => (
// //             <div key={s.title} className="group rounded-2xl border border-border bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-red-200 hover:-translate-y-1">
// //               <div className="text-4xl mb-4">{s.icon}</div>
// //               <h3 className="font-bold text-lg group-hover:text-red-700 transition-colors">{s.title}</h3>
// //               <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
// //               <Link to="/services" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-red-700 hover:gap-2 transition-all">
// //                 Learn more <ChevronRight className="h-4 w-4" />
// //               </Link>
// //             </div>
// //           ))}
// //         </div>
// //       </section>

// //       {/* WHY CHOOSE US */}
// //       <section className="bg-gray-50 py-20">
// //         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
// //           <SectionHeading label="Why Deific Digital" title="Why Businesses Choose Us" highlight="Choose Us" />
// //           <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
// //             {[
// //               { icon: Shield, title: "Quality Assured", desc: "Every project undergoes rigorous QA testing before delivery." },
// //               { icon: Zap, title: "Fast Delivery", desc: "Agile methodology ensures on-time delivery without compromise." },
// //               { icon: Globe, title: "Global Reach", desc: "Serving clients across 20+ countries with 24/7 support." },
// //               { icon: Users, title: "Expert Team", desc: "30+ certified professionals with deep domain expertise." },
// //               { icon: Award, title: "Award Winning", desc: "Recognized by top industry bodies for innovation and quality." },
// //               { icon: Star, title: "5-Star Rated", desc: "Consistently rated 5 stars by our 550+ happy clients." },
// //             ].map((item) => (
// //               <div key={item.title} className="flex gap-4">
// //                 <div className="shrink-0 grid h-12 w-12 place-items-center rounded-xl bg-red-50">
// //                   <item.icon className="h-6 w-6 text-red-700" />
// //                 </div>
// //                 <div>
// //                   <h3 className="font-bold">{item.title}</h3>
// //                   <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* TESTIMONIALS */}
// //       <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
// //         <SectionHeading label="Client Love" title="What Our Clients Say" highlight="Clients Say" />
// //         <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
// //           {testimonials.map((t) => (
// //             <div key={t.name} className="rounded-2xl border border-border bg-white p-6 shadow-sm">
// //               <div className="flex gap-1 mb-4">
// //                 {Array.from({ length: t.rating }).map((_, i) => (
// //                   <Star key={i} className="h-4 w-4 fill-red-700 text-red-700" />
// //                 ))}
// //               </div>
// //               <p className="text-sm text-muted-foreground leading-relaxed">"{t.text}"</p>
// //               <div className="mt-4 flex items-center gap-3">
// //                 <div className="grid h-10 w-10 place-items-center rounded-full bg-red-100 text-red-700 font-bold text-sm">
// //                   {t.name[0]}
// //                 </div>
// //                 <div>
// //                   <p className="font-semibold text-sm">{t.name}</p>
// //                   <p className="text-xs text-muted-foreground">{t.role}</p>
// //                 </div>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </section>

// //       <CTABanner />
// //     </div>
// //   );
// // }
// import { Link } from "react-router-dom";
// import { ArrowRight, Star, Shield, Zap, Users, Globe, Award, ChevronRight, MessageSquare, Headphones, Sparkles } from "lucide-react";
// import { Counter } from "@/components/site/Counter";
// import { CTABanner } from "@/components/site/CTABanner";
// import { SectionHeading } from "@/components/site/SectionHeading";
// import officeImg from "@/assets/my_office.png";

// const services = [
//   { icon: "🌐", title: "Web Development", desc: "Custom, scalable web apps built with latest technologies." },
//   { icon: "📱", title: "Mobile Apps", desc: "Native & cross-platform apps for iOS and Android." },
//   { icon: "🎨", title: "UI/UX Design", desc: "Intuitive, beautiful interfaces that users love." },
//   { icon: "🤖", title: "AI Solutions", desc: "Smart automation and AI-driven business solutions." },
//   { icon: "☁️", title: "Cloud & DevOps", desc: "Scalable cloud infrastructure and CI/CD pipelines." },
//   { icon: "📊", title: "Digital Marketing", desc: "Data-driven strategies to grow your online presence." },
// ];

// const testimonials = [
//   {
//     name: "Rajesh Kumar",
//     role: "CEO, TechStartup India",
//     text: "Deific Digital transformed our vision into reality. Outstanding quality and on-time delivery.",
//     rating: 5,
//   },
//   {
//     name: "Priya Sharma",
//     role: "CTO, FinanceApp",
//     text: "Their team's expertise in React and Node.js helped us scale from 1K to 100K users seamlessly.",
//     rating: 5,
//   },
//   {
//     name: "Amit Singh",
//     role: "Founder, EduTech Platform",
//     text: "Best IT partner we've ever worked with. Professional, responsive, and truly talented.",
//     rating: 5,
//   },
// ];

// export default function HomePage() {
//   return (
//     <div className="min-h-screen">

//       {/* ═══════════════════════════════════════════════════════
//           HERO — Exactly matching the reference image (Webixy style)
//           Light background, organic curved image shape, floating badges
//       ═══════════════════════════════════════════════════════ */}
//       <section className="relative overflow-hidden bg-gradient-to-br from-white via-gray-50 to-white">
//         {/* Subtle background decorative elements */}
//         <div className="absolute inset-0 pointer-events-none">
//           <div className="absolute top-0 right-0 w-96 h-96 bg-red-50 rounded-full blur-3xl opacity-40" />
//           <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-30" />
//         </div>

//         {/* Bottom white wave separator */}
//         <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none">
//           <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 sm:h-20">
//             <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#f9fafb" />
//           </svg>
//         </div>

//         <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-16 lg:pb-28">
//           <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">

//             {/* LEFT TEXT CONTENT */}
//             <div className="flex-1 max-w-xl lg:max-w-[50%] z-10">
//               {/* Trust badge */}
//               <div className="inline-flex items-center gap-2 rounded-full bg-red-50 border border-red-100 px-4 py-1.5 text-xs font-bold text-red-700 mb-6">
//                 <Star className="h-3 w-3 fill-red-600 text-red-600" />
//                 TRUSTED BY 550+ BUSINESSES WORLDWIDE
//               </div>

//               <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.2]">
//                 Best Web Design Company
//                 <br />
//                 and Website Developers
//                 <br />
//                 <span className="text-red-600">Near You</span>
//               </h1>

//               <p className="mt-6 text-gray-600 text-base sm:text-lg leading-relaxed max-w-md">
//                 Webixy is the best international IT company with professional developers
//                 who provide our clients with high-quality app and web development services.
//                 We also provide digital marketing services such as social media marketing,
//                 email marketing, and more. We are an experienced mobile app development
//                 and website development company.
//               </p>

//               {/* CTA Buttons */}
//               <div className="mt-8 flex flex-wrap gap-4">
//                 <Link
//                   to="/contact"
//                   className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-200 transition-all hover:bg-red-700 hover:scale-105 hover:shadow-xl"
//                 >
//                   Get Free Consultation <ArrowRight className="h-4 w-4" />
//                 </Link>
//                 <Link
//                   to="/portfolio"
//                   className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition-all hover:border-red-300 hover:text-red-600 hover:shadow-md"
//                 >
//                   Learn More
//                 </Link>
//               </div>

//               {/* Mini stats row */}
//               <div className="mt-10 flex items-center gap-6 sm:gap-10">
//                 {[
//                   { value: "550+", label: "Clients" },
//                   { value: "98%", label: "Satisfaction" },
//                   { value: "8+", label: "Years" },
//                 ].map((s, i) => (
//                   <div key={s.label} className="flex items-center gap-4">
//                     {i > 0 && <div className="w-px h-8 bg-gray-200" />}
//                     <div>
//                       <div className="text-2xl sm:text-3xl font-black text-red-600">{s.value}</div>
//                       <div className="text-xs text-gray-400 font-medium tracking-wide">{s.label}</div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* RIGHT: ORGANIC CURVED IMAGE (exactly like reference photo) */}
//             <div className="relative flex-1 flex justify-center lg:justify-end">
//               {/* Main image container with organic wave shape */}
//               <div className="relative w-full max-w-md lg:max-w-lg">
//                 {/* Blob background glow */}
//                 <div className="absolute -inset-4 bg-gradient-to-tr from-red-100 via-pink-50 to-blue-50 rounded-[60%_40%_30%_70%/50%_40%_60%_50%] blur-2xl opacity-60" />
                
//                 {/* Image with organic clip-path matching Webixy style */}
//                 <div 
//                   className="relative overflow-hidden shadow-2xl"
//                   style={{
//                     clipPath: "path('M 0,80 C 40,20 80,0 140,0 L 400,0 C 450,0 480,30 480,80 L 480,420 C 480,480 450,520 400,520 L 140,520 C 80,520 40,480 0,420 Z')",
//                     borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
//                     background: "#fef2f2",
//                   }}
//                 >
//                   <img
//                     src={officeImg}
//                     alt="Webixy Team - Professional developers"
//                     className="w-full h-full object-cover scale-105"
//                     style={{ aspectRatio: "4/3", objectPosition: "center 20%" }}
//                   />
//                   {/* Gradient overlay for depth */}
//                   <div className="absolute inset-0 bg-gradient-to-tr from-red-900/10 via-transparent to-blue-900/5 mix-blend-overlay" />
//                 </div>

//                 {/* Floating badge: Client Satisfaction (top right on image) */}
//                 <div 
//                   className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl px-4 py-3 border border-gray-100 flex items-center gap-3 z-20"
//                   style={{ boxShadow: "0 15px 35px -10px rgba(0,0,0,0.1)" }}
//                 >
//                   <div className="h-10 w-10 rounded-xl bg-red-50 flex items-center justify-center">
//                     <Award className="h-5 w-5 text-red-600" />
//                   </div>
//                   <div>
//                     <p className="text-[11px] text-gray-400 font-semibold tracking-wide">Client Satisfaction</p>
//                     <p className="text-2xl font-black text-red-600 leading-none">98%</p>
//                   </div>
//                 </div>

//                 {/* Floating badge: Team Members (bottom left on image) */}
//                 <div 
//                   className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl px-4 py-3 border border-gray-100 flex items-center gap-3 z-20"
//                   style={{ boxShadow: "0 15px 35px -10px rgba(0,0,0,0.1)" }}
//                 >
//                   <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center">
//                     <Users className="h-5 w-5 text-white" />
//                   </div>
//                   <div>
//                     <p className="text-[11px] text-gray-400 font-semibold tracking-wide">Team Members</p>
//                     <p className="text-xl font-black text-gray-900 leading-none">30+</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Siya Chat Widget - exactly as in reference image */}
//       <div className="fixed bottom-6 right-6 z-50 group">
//         <div className="relative">
//           {/* Pulse animation ring */}
//           <div className="absolute inset-0 rounded-full bg-red-400 opacity-30 animate-ping group-hover:animate-none" />
//           <div className="relative bg-gradient-to-br from-red-500 to-red-600 rounded-full shadow-xl p-3 cursor-pointer hover:scale-105 transition-transform duration-200">
//             <MessageSquare className="h-6 w-6 text-white" />
//           </div>
//         </div>
//         {/* Chat greeting bubble */}
//         <div className="absolute bottom-16 right-0 bg-white rounded-2xl shadow-xl p-4 w-64 border border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto">
//           <div className="flex items-start gap-3">
//             <div className="h-8 w-8 rounded-full bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center text-white font-bold text-sm">
//               S
//             </div>
//             <div>
//               <p className="font-semibold text-gray-800 text-sm">Siya</p>
//               <p className="text-xs text-gray-500 mt-1">Hello! I'm your personal aid. Drop me a line whenever you have questions.</p>
//             </div>
//           </div>
//           <div className="absolute -bottom-2 right-4 w-4 h-4 bg-white rotate-45 border-r border-b border-gray-100" />
//         </div>
//       </div>

//       {/* STATS BAR */}
//       <section className="bg-gray-50 border-y border-gray-100">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
//           <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
//             {[
//               { to: 550, suffix: "+", label: "Clients Worldwide" },
//               { to: 98, suffix: "%", label: "Client Satisfaction" },
//               { to: 120, suffix: "+", label: "Projects Delivered" },
//               { to: 8, suffix: "+", label: "Years Experience" },
//             ].map((stat) => (
//               <div key={stat.label} className="text-center">
//                 <p className="text-4xl font-extrabold text-red-600">
//                   <Counter to={stat.to} suffix={stat.suffix} />
//                 </p>
//                 <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* SERVICES */}
//       <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
//         <SectionHeading label="What We Do" title="Our Core Services" highlight="Core Services" description="End-to-end digital solutions tailored for your business needs." />
//         <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//           {services.map((s) => (
//             <div key={s.title} className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-red-100 hover:-translate-y-1">
//               <div className="text-4xl mb-4">{s.icon}</div>
//               <h3 className="font-bold text-lg text-gray-800 group-hover:text-red-600 transition-colors">{s.title}</h3>
//               <p className="mt-2 text-sm text-gray-500">{s.desc}</p>
//               <Link to="/services" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-red-600 hover:gap-2 transition-all">
//                 Learn more <ChevronRight className="h-4 w-4" />
//               </Link>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* WHY CHOOSE US */}
//       <section className="bg-gray-50 py-20">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <SectionHeading label="Why Deific Digital" title="Why Businesses Choose Us" highlight="Choose Us" />
//           <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
//             {[
//               { icon: Shield, title: "Quality Assured", desc: "Every project undergoes rigorous QA testing before delivery." },
//               { icon: Zap, title: "Fast Delivery", desc: "Agile methodology ensures on-time delivery without compromise." },
//               { icon: Globe, title: "Global Reach", desc: "Serving clients across 20+ countries with 24/7 support." },
//               { icon: Users, title: "Expert Team", desc: "30+ certified professionals with deep domain expertise." },
//               { icon: Award, title: "Award Winning", desc: "Recognized by top industry bodies for innovation and quality." },
//               { icon: Star, title: "5-Star Rated", desc: "Consistently rated 5 stars by our 550+ happy clients." },
//             ].map((item) => (
//               <div key={item.title} className="flex gap-4">
//                 <div className="shrink-0 grid h-12 w-12 place-items-center rounded-xl bg-red-50">
//                   <item.icon className="h-6 w-6 text-red-600" />
//                 </div>
//                 <div>
//                   <h3 className="font-bold text-gray-800">{item.title}</h3>
//                   <p className="mt-1 text-sm text-gray-500">{item.desc}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* TESTIMONIALS */}
//       <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
//         <SectionHeading label="Client Love" title="What Our Clients Say" highlight="Clients Say" />
//         <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//           {testimonials.map((t) => (
//             <div key={t.name} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
//               <div className="flex gap-1 mb-4">
//                 {Array.from({ length: t.rating }).map((_, i) => (
//                   <Star key={i} className="h-4 w-4 fill-red-500 text-red-500" />
//                 ))}
//               </div>
//               <p className="text-sm text-gray-600 leading-relaxed">"{t.text}"</p>
//               <div className="mt-4 flex items-center gap-3">
//                 <div className="grid h-10 w-10 place-items-center rounded-full bg-red-100 text-red-700 font-bold text-sm">
//                   {t.name[0]}
//                 </div>
//                 <div>
//                   <p className="font-semibold text-sm text-gray-800">{t.name}</p>
//                   <p className="text-xs text-gray-500">{t.role}</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       <CTABanner />
//     </div>
//   );
// }
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Star,
  Shield,
  Zap,
  Users,
  Globe,
  Award,
  ChevronRight,
  MessageSquare,
} from "lucide-react";
import { Counter } from "@/components/site/Counter";
import { CTABanner } from "@/components/site/CTABanner";
import { SectionHeading } from "@/components/site/SectionHeading";
import officeImg from "@/assets/my_office.png";

const services = [
  {
    icon: "🌐",
    title: "Web Development",
    desc: "Custom, scalable web apps built with latest technologies.",
  },
  {
    icon: "📱",
    title: "Mobile Apps",
    desc: "Native & cross-platform apps for iOS and Android.",
  },
  {
    icon: "🎨",
    title: "UI/UX Design",
    desc: "Intuitive, beautiful interfaces that users love.",
  },
  {
    icon: "🤖",
    title: "AI Solutions",
    desc: "Smart automation and AI-driven business solutions.",
  },
  {
    icon: "☁️",
    title: "Cloud & DevOps",
    desc: "Scalable cloud infrastructure and CI/CD pipelines.",
  },
  {
    icon: "📊",
    title: "Digital Marketing",
    desc: "Data-driven strategies to grow your online presence.",
  },
];

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "CEO, TechStartup India",
    text: "Webixy transformed our vision into reality. Outstanding quality and on-time delivery.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "CTO, FinanceApp",
    text: "Their team's expertise in React and Node.js helped us scale from 1K to 100K users seamlessly.",
    rating: 5,
  },
  {
    name: "Amit Singh",
    role: "Founder, EduTech Platform",
    text: "Best IT partner we've ever worked with. Professional, responsive, and truly talented.",
    rating: 5,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* ═══════════════════════════════════════════════════════
          HERO — Exactly matching the reference image (Webixy style)
          Light background, organic curved image shape, floating badges
      ═══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-gray-50 to-white">
        {/* Subtle background decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-50 rounded-full blur-3xl opacity-40" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-30" />
        </div>

        {/* Bottom white wave separator */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 sm:h-20">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#f9fafb" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-16 lg:pb-28">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
            {/* LEFT TEXT CONTENT */}
            <div className="flex-1 max-w-xl lg:max-w-[50%] z-10">
              {/* Trust badge */}
              <div className="inline-flex items-center gap-2 rounded-full bg-red-50 border border-red-100 px-4 py-1.5 text-xs font-bold text-red-700 mb-6">
                <Star className="h-3 w-3 fill-red-600 text-red-600" />
                TRUSTED BY 550+ BUSINESSES WORLDWIDE
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.2]">
                Best Web Design Company
                <br />
                and Website Developers
                <br />
                <span className="text-red-600">Near You</span>
              </h1>

              <p className="mt-6 text-gray-600 text-base sm:text-lg leading-relaxed max-w-md">
                deific is the best international IT company with professional
                developers who provide our clients with high-quality app and
                web development services. We also provide digital marketing
                services such as social media marketing, email marketing, and
                more. We are an experienced mobile app development and website
                development company.
              </p>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-200 transition-all hover:bg-red-700 hover:scale-105 hover:shadow-xl"
                >
                  Get Free Consultation <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition-all hover:border-red-300 hover:text-red-600 hover:shadow-md"
                >
                  Learn More
                </Link>
              </div>

              {/* Mini stats row */}
              <div className="mt-10 flex items-center gap-6 sm:gap-10">
                {[
                  { value: "550+", label: "Clients" },
                  { value: "98%", label: "Satisfaction" },
                  { value: "8+", label: "Years" },
                ].map((s, i) => (
                  <div key={s.label} className="flex items-center gap-4">
                    {i > 0 && <div className="w-px h-8 bg-gray-200" />}
                    <div>
                      <div className="text-2xl sm:text-3xl font-black text-red-600">
                        {s.value}
                      </div>
                      <div className="text-xs text-gray-400 font-medium tracking-wide">
                        {s.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: ORGANIC CURVED IMAGE (exactly like reference photo) */}
            <div className="relative flex-1 flex justify-center lg:justify-end">
              {/* Main image container with organic wave shape */}
              <div className="relative w-full max-w-md lg:max-w-lg">
                {/* Blob background glow */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-red-100 via-pink-50 to-blue-50 rounded-[60%_40%_30%_70%/50%_40%_60%_50%] blur-2xl opacity-60" />

                {/* Image with organic clip-path matching Webixy style */}
                <div
                  className="relative overflow-hidden shadow-2xl"
                  style={{
                    clipPath:
                      "path('M 0,80 C 40,20 80,0 140,0 L 400,0 C 450,0 480,30 480,80 L 480,420 C 480,480 450,520 400,520 L 140,520 C 80,520 40,480 0,420 Z')",
                    borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
                    background: "#fef2f2",
                  }}
                >
                  <img
                    src={officeImg}
                    alt="Webixy Team - Professional developers"
                    className="w-full h-full object-cover scale-105"
                    style={{ aspectRatio: "4/3", objectPosition: "center 20%" }}
                  />
                  {/* Gradient overlay for depth */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-red-900/10 via-transparent to-blue-900/5 mix-blend-overlay" />
                </div>

                {/* Floating badge: Client Satisfaction (top right on image) */}
                <div
                  className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl px-4 py-3 border border-gray-100 flex items-center gap-3 z-20"
                  style={{ boxShadow: "0 15px 35px -10px rgba(0,0,0,0.1)" }}
                >
                  <div className="h-10 w-10 rounded-xl bg-red-50 flex items-center justify-center">
                    <Award className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <p className="text-[11px] text-gray-400 font-semibold tracking-wide">
                      Client Satisfaction
                    </p>
                    <p className="text-2xl font-black text-red-600 leading-none">
                      98%
                    </p>
                  </div>
                </div>

                {/* Floating badge: Team Members (bottom left on image) */}
                <div
                  className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl px-4 py-3 border border-gray-100 flex items-center gap-3 z-20"
                  style={{ boxShadow: "0 15px 35px -10px rgba(0,0,0,0.1)" }}
                >
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center">
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-[11px] text-gray-400 font-semibold tracking-wide">
                      Team Members
                    </p>
                    <p className="text-xl font-black text-gray-900 leading-none">
                      30+
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Siya Chat Widget - exactly as in reference image */}
      <div className="fixed bottom-6 right-6 z-50 group">
        <div className="relative">
          {/* Pulse animation ring */}
          <div className="absolute inset-0 rounded-full bg-red-400 opacity-30 animate-ping group-hover:animate-none" />
          <div className="relative bg-gradient-to-br from-red-500 to-red-600 rounded-full shadow-xl p-3 cursor-pointer hover:scale-105 transition-transform duration-200">
            <MessageSquare className="h-6 w-6 text-white" />
          </div>
        </div>
        {/* Chat greeting bubble */}
        <div className="absolute bottom-16 right-0 bg-white rounded-2xl shadow-xl p-4 w-64 border border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto">
          <div className="flex items-start gap-3">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center text-white font-bold text-sm">
              S
            </div>
            <div>
              <p className="font-semibold text-gray-800 text-sm">Siya</p>
              <p className="text-xs text-gray-500 mt-1">
                Hello! I'm your personal aid. Drop me a line whenever you have
                questions.
              </p>
            </div>
          </div>
          <div className="absolute -bottom-2 right-4 w-4 h-4 bg-white rotate-45 border-r border-b border-gray-100" />
        </div>
      </div>

      {/* STATS BAR */}
      <section className="bg-gray-50 border-y border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {[
              { to: 550, suffix: "+", label: "Clients Worldwide" },
              { to: 98, suffix: "%", label: "Client Satisfaction" },
              { to: 120, suffix: "+", label: "Projects Delivered" },
              { to: 8, suffix: "+", label: "Years Experience" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl font-extrabold text-red-600">
                  <Counter to={stat.to} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading
          label="What We Do"
          title="Our Core Services"
          highlight="Core Services"
          description="End-to-end digital solutions tailored for your business needs."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-red-100 hover:-translate-y-1"
            >
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="font-bold text-lg text-gray-800 group-hover:text-red-600 transition-colors">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-gray-500">{s.desc}</p>
              <Link
                to="/services"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-red-600 hover:gap-2 transition-all"
              >
                Learn more <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Why Webixy"
            title="Why Businesses Choose Us"
            highlight="Choose Us"
          />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Shield,
                title: "Quality Assured",
                desc: "Every project undergoes rigorous QA testing before delivery.",
              },
              {
                icon: Zap,
                title: "Fast Delivery",
                desc: "Agile methodology ensures on-time delivery without compromise.",
              },
              {
                icon: Globe,
                title: "Global Reach",
                desc: "Serving clients across 20+ countries with 24/7 support.",
              },
              {
                icon: Users,
                title: "Expert Team",
                desc: "30+ certified professionals with deep domain expertise.",
              },
              {
                icon: Award,
                title: "Award Winning",
                desc: "Recognized by top industry bodies for innovation and quality.",
              },
              {
                icon: Star,
                title: "5-Star Rated",
                desc: "Consistently rated 5 stars by our 550+ happy clients.",
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="shrink-0 grid h-12 w-12 place-items-center rounded-xl bg-red-50">
                  <item.icon className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{item.title}</h3>
                  <p className="mt-1 text-sm text-gray-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading
          label="Client Love"
          title="What Our Clients Say"
          highlight="Clients Say"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-red-500 text-red-500" />
                ))}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                "{t.text}"
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-red-100 text-red-700 font-bold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-sm text-gray-800">
                    {t.name}
                  </p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </div>
  );
}