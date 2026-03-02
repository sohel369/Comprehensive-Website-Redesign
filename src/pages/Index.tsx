import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import ServiceCard from "@/components/ServiceCard";
import { Button } from "@/components/ui/button";
import {
  Heart, Users, Clock, Truck, Shield, Stethoscope,
  ArrowRight, CheckCircle2, Phone
} from "lucide-react";

const services = [
  {
    icon: <Heart className="h-6 w-6" />,
    title: "Respite Services",
    description: "Temporary relief for primary caregivers. We provide a safe, high-quality care environment for your loved ones while you take the time you need to recharge.",
  },
  {
    icon: <Clock className="h-6 w-6" />,
    title: "Adult Day Services",
    description: "Available in both A.M. and P.M. blocks, our adult day programs offer a structured environment focused on social engagement and therapeutic activities.",
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Community Group Activities",
    description: "Promoting inclusion and social interaction through a range of community-based activities designed to build lasting ties and participation.",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Vocational Rehabilitation",
    description: "Assisting individuals in gaining the skills, confidence, and professional support needed to find and maintain meaningful employment.",
  },
  {
    icon: <Stethoscope className="h-6 w-6" />,
    title: "On-Call Nurse Services",
    description: "Immediate medical support available when required. Our trained nursing staff addresses medical concerns promptly and with professional clinical care.",
  },
  {
    icon: <Truck className="h-6 w-6" />,
    title: "Non-Medical Transportation",
    description: "Safe, reliable, and comfortable transportation services for appointments, community activities, or events with trained, compassionate drivers.",
  },
];

const highlights = [
  "Customized care plans tailored to individual needs",
  "Professional & trained staff — CPR & First Aid certified",
  "On-call RN available 24/7",
  "Certified in 88 Ohio counties",
  "Community integration & companionship",
  "CPI-trained for crisis prevention",
];

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <HeroSection
        title="Compassionate Care Tailored to Your Family's Needs"
        subtitle="Professional home care services and direct support caregivers serving Northwest Ohio. We provide reliable, expert caregiving — 24 hours a day, 7 days a week."
        image="/images/premium-hero.png"
      >
        <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
          <Link to="/contact">Get Started Today</Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
          <a href="tel:4197040316">
            <Phone className="h-4 w-4 mr-2" />
            419-704-0316
          </a>
        </Button>
      </HeroSection>

      {/* Trust bar - Shinier */}
      <section className="bg-teal-dark/95 backdrop-blur-md py-4 border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/10 via-transparent to-secondary/10 opacity-30 pointer-events-none" />
        <div className="container relative z-10">
          <p className="text-center text-white/90 text-sm md:text-base font-black uppercase tracking-[0.25em] drop-shadow-sm">
            Certified by The Ohio Department of Developmental Disabilities <span className="text-secondary mx-3">•</span> Serving 88 counties across Ohio
          </p>
        </div>
      </section>

      {/* Services overview - Premium Dark Theme */}
      <section className="py-32 relative overflow-hidden bg-teal-dark">
        {/* Luxury Background Elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[150px] -mr-64 -mt-64 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[150px] -ml-64 -mb-64 animate-pulse delay-1000" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />

        <div className="container relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-24 px-4">
            <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-white/5 text-secondary text-[0.8rem] font-black uppercase tracking-[0.4em] mb-10 border border-white/10 shadow-2xl backdrop-blur-xl">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse shadow-[0_0_10px_rgba(244,114,114,1)]" />
              Our Signature Services
            </div>
            <h2 className="text-5xl md:text-8xl font-display font-black mt-2 mb-10 tracking-tighter leading-[0.85] text-white">
              Elevating the Standard of <span className="text-secondary drop-shadow-[0_0_30px_rgba(244,114,114,0.4)]">Premium Care</span>
            </h2>
            <p className="text-white/60 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed font-medium">
              A curated suite of clinical and companion services designed for the most discerning families in Northwest Ohio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.title} {...service} index={index} />
            ))}
          </div>

          <div className="text-center mt-24">
            <Button asChild className="h-24 px-20 bg-secondary hover:bg-white hover:text-primary text-secondary-foreground text-2xl font-black rounded-[2rem] transition-all hover:scale-110 active:scale-95 shadow-[0_30px_60px_-10px_rgba(244,114,114,0.6)] border border-white/20 glass-shiny">
              <Link to="/services">
                View All Premium Services <ArrowRight className="h-6 w-6 ml-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About / Why section */}
      <section className="section-light py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Why Reliance</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">Care You Can Count On</h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                We offer flexible direct care support for individuals with developmental or physical disabilities, seniors, those with cancer and more. Whether you need occasional caregiving support or round-the-clock assistance, our team is here for you.
              </p>
              <ul className="space-y-3">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-foreground text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Link to="/about">Learn More About Us</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/images/hero-services.jpg"
                alt="Community day services at Reliance Care Solutions"
                className="rounded-xl shadow-xl w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-secondary text-secondary-foreground rounded-xl p-6 shadow-lg hidden lg:block">
                <div className="text-3xl font-display font-bold">24/7</div>
                <div className="text-sm">Care Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Youth Programs CTA - Glossy & Shiny */}
      <section className="relative overflow-hidden py-32">
        <img src="/images/hero-youth.jpg" alt="" className="absolute inset-0 w-full h-full object-cover scale-105" />
        <div className="absolute inset-0 bg-teal-dark/95 backdrop-blur-[2px]" />

        <div className="relative container z-10 flex justify-center">
          <div className="max-w-3xl glass-card p-12 md:p-20 rounded-[3rem] border border-white/20 text-center glass-shiny relative group overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(244,114,114,0.15)_0%,transparent_50%)] pointer-events-none" />

            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 text-white text-[0.75rem] font-black tracking-[0.3em] uppercase mb-10 border border-white/20 shadow-xl backdrop-blur-md">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse shadow-[0_0_10px_rgba(244,114,114,0.8)]" />
              New Major Expansion
            </div>
            <h2 className="text-5xl md:text-7xl font-display font-black text-white mt-2 mb-8 leading-[0.9] tracking-tighter">
              Youth & Children's<br />
              <span className="text-secondary drop-shadow-[0_0_30px_rgba(244,114,114,0.4)]">Specialized Services</span>
            </h2>
            <p className="text-white/80 text-xl leading-relaxed mb-12 max-w-xl mx-auto font-medium">
              We've expanded our mission to include licensed group homes, emergency respite, CANS assessments, and therapeutic animal interactions for kids and youth.
            </p>
            <Button asChild size="lg" className="h-18 px-12 bg-secondary hover:bg-white hover:text-primary text-secondary-foreground text-lg font-black shadow-2xl transition-all hover:scale-105 active:scale-95 rounded-2xl glass-shiny border border-white/20">
              <Link to="/youth">Explore Youth Programs <ArrowRight className="h-5 w-5 ml-3" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      {/* CTA */}
      <section className="py-44 relative overflow-hidden">
        <img
          src="/images/premium-cta.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover scale-110"
        />
        <div className="absolute inset-0 bg-teal-dark/95 backdrop-blur-[4px]" />

        <div className="container relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="bg-white/5 backdrop-blur-2xl rounded-[3rem] p-16 md:p-24 border border-white/20 text-center shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] glass-shiny group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.08)_0%,transparent_60%)] pointer-events-none" />

              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-secondary/20 text-secondary text-[0.8rem] font-bold tracking-[0.3em] uppercase mb-10 border border-secondary/30 shadow-[0_0_20px_rgba(244,114,114,0.2)]">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse shadow-[0_0_10px_rgba(244,114,114,0.5)]" />
                Let's Transform Care Together
              </div>
              <h2 className="text-6xl md:text-7xl font-display font-black text-white mb-10 leading-[0.9] tracking-tighter">
                Experience <span className="text-secondary drop-shadow-[0_0_30px_rgba(244,114,114,0.5)]">Shiny Premium</span> Care Today
              </h2>
              <p className="text-white/80 text-2xl mb-16 max-w-2xl mx-auto leading-relaxed font-semibold">
                Join a community where clinical excellence meets unwavering compassion. Our team is ready to support your family's unique journey.
              </p>
              <div className="flex flex-col lg:flex-row justify-center items-center gap-10">
                <Button asChild size="lg" className="h-20 px-14 bg-secondary hover:bg-secondary/90 text-secondary-foreground text-xl font-black shadow-[0_20px_50px_-10px_rgba(244,114,114,0.5)] transition-all hover:scale-105 active:scale-95 rounded-2xl glass-shiny border border-white/20">
                  <Link to="/contact">Schedule a Consultation</Link>
                </Button>
                <div className="flex items-center gap-8">
                  <div className="w-20 h-[1px] bg-white/20 hidden sm:block" />
                  <a href="tel:4197040316" className="flex items-center gap-5 group">
                    <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all duration-500 shadow-xl group-hover:rotate-12 border-white/30 backdrop-blur-md">
                      <Phone className="h-7 w-7" />
                    </div>
                    <div className="text-left">
                      <div className="text-[11px] font-black uppercase tracking-[0.2em] text-white/40 mb-1">Direct Presence</div>
                      <div className="text-3xl font-black text-white tracking-tight group-hover:text-secondary transition-colors">419-704-0316</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
