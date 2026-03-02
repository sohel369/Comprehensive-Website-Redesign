import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import ServiceCard from "@/components/ServiceCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Home, ShieldAlert, ClipboardCheck, Dog, Phone, ArrowRight } from "lucide-react";

const youthServices = [
  {
    icon: <Home className="h-6 w-6" />,
    title: "Group Home Services for Children",
    description: "Our licensed group homes offer a safe, structured, and nurturing residential environment for children. We focus on individual developmental needs, personalized growth plans, and holistic well-being within a supportive home-like setting.",
  },
  {
    icon: <ShieldAlert className="h-6 w-6" />,
    title: "Emergency Respite Placement",
    description: "In times of family crisis or urgent transition, we provide immediate emergency respite placement. Our program ensures a trauma-informed, safe, and stable environment for children requiring short-term intensive support.",
  },
  {
    icon: <ClipboardCheck className="h-6 w-6" />,
    title: "Certified CANS Assessments",
    description: "Using the Child and Adolescent Needs and Strengths (CANS) tool, our certified assessors provide comprehensive evaluations to identify unique behavioral, social, and emotional needs, ensuring tailored care plans.",
  },
  {
    icon: <Dog className="h-6 w-6" />,
    title: "Horse & Animal Interactions",
    description: "Our therapeutic animal-assisted programs facilitate emotional healing and confidence-building. Working with horses and therapy animals helps children develop empathy, self-regulation, and social skills in a peaceful setting.",
  },
];

const Youth = () => {
  return (
    <Layout>
      <HeroSection
        title="Youth & Children's Programs"
        subtitle="Specialized care, assessment, and support services designed to help children and youth thrive in safe, nurturing environments."
        image="/images/hero-youth.jpg"
        compact
      />

      {/* Intro - Shinier */}
      <section className="py-24 bg-gradient-to-b from-teal-ultra-light/50 to-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="container">
          <div className="max-w-4xl mx-auto text-center mb-20 px-4">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 text-primary text-[0.7rem] font-black tracking-[0.25em] uppercase mb-8 border border-primary/20 shadow-sm backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              New Expanded Programs
            </div>
            <h2 className="text-5xl md:text-7xl font-display font-black mt-2 mb-8 text-teal-dark tracking-tight leading-[0.95]">
              Dedicated Support for <span className="text-secondary drop-shadow-sm">Young Lives</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-medium">
              Reliance Care Solutions has significantly expanded our specialized programs to serve children and youth across all 88 Ohio counties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:px-10">
            {youthServices.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Equine therapy highlight - Shiny Glossy */}
      <section className="relative overflow-hidden py-32 flex items-center justify-center">
        <img src="/images/hero-equine.jpg" alt="Horse therapy session" className="absolute inset-0 w-full h-full object-cover scale-110" />
        <div className="absolute inset-0 bg-teal-dark/95 backdrop-blur-[3px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.1)_0%,transparent_60%)] z-10" />

        <div className="relative container z-20 flex justify-center">
          <div className="max-w-4xl glass-card p-12 md:p-20 rounded-[3rem] border border-white/20 text-center glass-shiny relative group overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.05)_0%,transparent_100%)] pointer-events-none" />
            <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-8 tracking-tighter leading-[0.9]">
              Healing Through <span className="text-secondary drop-shadow-[0_0_20px_rgba(244,114,114,0.4)]">Connection</span>
            </h2>
            <p className="text-white/80 text-xl leading-relaxed mb-8 max-w-2xl mx-auto font-medium">
              Our equine and animal-assisted therapy programs offer children a unique path to emotional healing. Working with horses and other animals builds trust, confidence, and emotional regulation.
            </p>
            <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-white/60 text-sm font-bold backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              Guided by Trained Professionals
            </div>
          </div>
        </div>
      </section>

      {/* Safety & Training */}
      <section className="section-light py-16">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">Safety &amp; Staff Training</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-border/50">
                <CardContent className="p-6">
                  <h3 className="font-display text-lg font-semibold mb-2">CPI Training</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    All staff are trained in Crisis Prevention Institute (CPI) techniques to effectively manage challenging situations, ensuring the safety and well-being of every child in our care.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-6">
                  <h3 className="font-display text-lg font-semibold mb-2">Prevention First Steps</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Our team is trained in Prevention First Steps (PFS) to provide immediate care and support when necessary, ensuring rapid, informed response in any situation.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA - Shinier */}
      <section className="py-24">
        <div className="container">
          <div className="gradient-teal rounded-[3rem] p-12 md:p-20 text-center text-primary-foreground relative overflow-hidden glass-shiny border border-white/10 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.3)] group">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(244,114,114,0.2)_0%,transparent_50%)] pointer-events-none" />
            <h2 className="text-4xl md:text-6xl font-display font-black mb-8 tracking-tighter leading-tight drop-shadow-lg">Learn More About Our <span className="text-secondary">Youth Programs</span></h2>
            <p className="text-white/80 text-xl mb-12 max-w-2xl mx-auto leading-relaxed font-semibold">
              Have questions about our children's services? Our team is ready to help you understand your options and find the right program.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <Button asChild size="lg" className="h-18 px-12 bg-secondary hover:bg-white hover:text-primary text-secondary-foreground text-lg font-black shadow-xl transition-all hover:scale-105 active:scale-95 rounded-2xl glass-shiny border border-white/20">
                <Link to="/contact">Contact Us <ArrowRight className="h-5 w-5 ml-3" /></Link>
              </Button>
              <a href="tel:4197040316" className="flex items-center gap-5 group/phone">
                <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-secondary group-hover/phone:bg-secondary group-hover/phone:text-white transition-all duration-500 shadow-xl group-hover/phone:rotate-12 backdrop-blur-md">
                  <Phone className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-1">Youth Support Line</div>
                  <div className="text-2xl font-black text-white tracking-tight group-hover/phone:text-secondary transition-colors">419-704-0316</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Youth;
