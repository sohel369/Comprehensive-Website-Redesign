import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import ServiceCard from "@/components/ServiceCard";
import { Button } from "@/components/ui/button";
import {
  Heart, Clock, Users, Briefcase, Stethoscope, Truck,
  Dog, Shield, GraduationCap, ArrowRight
} from "lucide-react";

const adultServices = [
  {
    icon: <Heart className="h-6 w-6" />,
    title: "Respite Services",
    description: "Temporary relief for primary caregivers. We provide a safe, high-quality care environment for your loved ones while you take the time you need to recharge.",
  },
  {
    icon: <Clock className="h-6 w-6" />,
    title: "Adult Day Services (A.M. & P.M.)",
    description: "Structured morning and afternoon programs offering social engagement, therapeutic activities, and a safe environment for adults needing daily support.",
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Community Group Activities",
    description: "Promoting inclusion and social interaction through a range of community-based activities designed to build lasting ties and participation.",
  },
  {
    icon: <Briefcase className="h-6 w-6" />,
    title: "Vocational Rehabilitation",
    description: "Assisting individuals in gaining the skills, confidence, and professional support needed to find and maintain meaningful employment.",
  },
  {
    icon: <Stethoscope className="h-6 w-6" />,
    title: "On-Call Nurse Services",
    description: "Immediate medical support available 24/7. Our trained nursing staff addresses medical concerns promptly and with professional clinical care.",
  },
  {
    icon: <Truck className="h-6 w-6" />,
    title: "Non-Medical Transportation",
    description: "Safe, reliable, and comfortable transportation services for appointments, community activities, or events with trained, compassionate drivers.",
  },
];

const specializedServices = [
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Safety & Staff Training",
    description: "All staff are trained in Crisis Prevention Institute (CPI) and Prevention First Steps (PFS) techniques to ensure the highest safety standards.",
  },
  {
    icon: <Dog className="h-6 w-6" />,
    title: "Horse & Animal Interactions",
    description: "Therapeutic interactions that promote emotional healing, confidence, and personal development in a nurturing outdoor environment.",
  },
  {
    icon: <GraduationCap className="h-6 w-6" />,
    title: "Certified CANS Assessments",
    description: "Professional evaluations using the Child and Adolescent Needs and Strengths tool to identify unique needs and guide effective care.",
  },
];

const Services = () => {
  return (
    <Layout>
      <HeroSection
        title="Our Services"
        subtitle="Comprehensive caregiving solutions tailored to meet the unique needs of every individual and family we serve."
        image="/images/hero-services.jpg"
        compact
      />

      {/* Services Grid - Premium Dark Theme */}
      <section className="py-24 bg-teal-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -mr-32 -mt-32" />
        <div className="container relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-20 px-4">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 text-secondary text-[0.7rem] font-black tracking-[0.25em] uppercase mb-8 border border-white/10 shadow-sm backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              Adult & Community Care
            </div>
            <h2 className="text-5xl md:text-8xl font-display font-black text-white mb-8 tracking-tighter leading-[0.85]">
              Premier <span className="text-secondary italic">Support</span> Services
            </h2>
            <p className="text-xl text-white/60 leading-relaxed max-w-2xl mx-auto font-medium">
              We provide a full spectrum of support services designed to empower individuals and strengthen families across Northwest Ohio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
            {adultServices.map((service, index) => (
              <ServiceCard key={service.title} {...service} index={index} />
            ))}
          </div>

          <div className="text-center max-w-4xl mx-auto mb-20 pt-20 border-t border-white/10 relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-secondary/40 to-transparent" />
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 text-primary text-[0.7rem] font-black tracking-[0.25em] uppercase mb-8 border border-white/10 shadow-sm backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Specialized Support
            </div>
            <h2 className="text-4xl md:text-7xl font-display font-black text-white mb-8 tracking-tighter leading-[0.9]">
              Expert <span className="text-primary italic">Clinical</span> Care
            </h2>
            <p className="text-xl text-white/60 leading-relaxed max-w-2xl mx-auto font-medium">
              Comprehensive assessments and expert training to ensure the highest quality of safety and clinical care for your loved ones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {specializedServices.map((service, index) => (
              <ServiceCard key={service.title} {...service} index={index + 6} />
            ))}
          </div>
        </div>
      </section>

      {/* Waiver Info */}
      <section className="section-light py-16">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Waiver &amp; Payment Options</h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              We work with a variety of payment options and waiver programs, including the Ohio Department of Developmental Disabilities waivers. Our team can help you navigate the process to ensure you receive the support you're entitled to.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link to="/contact">Inquire About Coverage</Link>
              </Button>
              <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <a href="tel:4197040316">Call 419-704-0316</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Youth CTA - Shinier */}
      <section className="py-24">
        <div className="container">
          <div className="gradient-teal rounded-[3rem] p-12 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-12 relative overflow-hidden glass-shiny border border-white/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] group">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(244,114,114,0.15)_0%,transparent_50%)] pointer-events-none" />
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-display font-black text-white mb-4 tracking-tighter leading-none">
                Youth & <span className="text-secondary drop-shadow-md">Children's</span> Programs
              </h2>
              <p className="text-white/80 text-xl font-semibold leading-relaxed">Discover our expanded services for children and youth in need — provided with unwavering compassion.</p>
            </div>
            <Button asChild size="lg" className="h-18 px-12 bg-secondary hover:bg-white hover:text-primary text-secondary-foreground text-lg font-black shadow-2xl transition-all hover:scale-105 active:scale-95 rounded-2xl glass-shiny border border-white/20 shrink-0">
              <Link to="/youth">View Youth Programs <ArrowRight className="h-5 w-5 ml-3" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
