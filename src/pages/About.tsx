import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight } from "lucide-react";

const values = [
  { title: "Compassion First", description: "Every interaction is guided by empathy, respect, and genuine care for the individuals and families we serve." },
  { title: "Professional Excellence", description: "Our team maintains the highest standards through ongoing training, certifications, and a commitment to continuous improvement." },
  { title: "Customized Approach", description: "No two care plans are alike. We tailor our services to each individual's unique needs, strengths, and goals." },
  { title: "Community Partnership", description: "We actively engage with the communities we serve, building relationships that strengthen the fabric of Northwest Ohio." },
];

const About = () => {
  return (
    <Layout>
      <HeroSection
        title="Decades of Compassion, Committed to Your Future"
        subtitle="A trusted caregiving partner dedicated to empowering individuals and families across all 88 counties of Northwest Ohio with dignity and professional excellence."
        image="/images/hero-home.jpg"
        compact
      />

      {/* Story - Shinier */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative group">
              <div className="absolute -top-12 -left-12 w-64 h-64 bg-secondary/10 rounded-full blur-[100px] animate-pulse" />
              <div className="absolute -bottom-12 -right-12 w-80 h-80 bg-primary/10 rounded-full blur-[100px] animate-pulse delay-700" />
              <div className="relative z-10 p-4 bg-white/40 backdrop-blur-xl border border-white/60 rounded-[3rem] shadow-2xl glass-shiny overflow-hidden">
                <img
                  src="/images/hero-respite.png"
                  alt="Compassionate care at Reliance Care Solutions"
                  className="rounded-[2rem] shadow-premium w-full object-cover aspect-[4/3] transform group-hover:scale-[1.05] transition-transform duration-1000"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-white/90 backdrop-blur-2xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] p-10 rounded-3xl border border-white z-20 hidden md:block glass-shiny">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-2.5 h-12 bg-secondary rounded-full shadow-[0_0_15px_rgba(244,114,114,0.5)]" />
                  <span className="text-4xl font-display font-black text-teal-dark tracking-tighter leading-none">24/7</span>
                </div>
                <p className="text-[0.7rem] font-black text-secondary uppercase tracking-[0.25em] leading-tight max-w-[120px]">Always On Call For Your Family</p>
              </div>
            </div>
            <div className="space-y-10">
              <div>
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-secondary/10 text-secondary text-[0.75rem] font-black uppercase tracking-[0.25em] mb-8 border border-secondary/20 shadow-sm backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                  Our Mission
                </div>
                <h2 className="text-5xl md:text-7xl font-display font-black text-teal-dark leading-[0.9] tracking-tighter">
                  Who We Are & What We <span className="text-primary italic">Believe</span>
                </h2>
              </div>
              <div className="space-y-8 text-xl text-muted-foreground leading-relaxed font-medium max-w-2xl">
                <p>
                  Reliance Care Solutions is more than just a provider; we are a professional home care and direct support family based in Toledo, Ohio. Certified by the Ohio Department of Developmental Disabilities, we proudly serve individuals across every single one of Ohio's 88 counties.
                </p>
                <p className="text-teal-dark font-black border-l-4 border-secondary pl-6 italic bg-secondary/5 py-4 rounded-r-2xl">
                  "We believe access to high-quality, compassionate care is a fundamental right, not a privilege."
                </p>
              </div>
              <div className="pt-6 flex flex-wrap gap-6 items-center">
                <Button asChild size="lg" className="h-18 px-10 bg-primary hover:bg-primary/95 text-primary-foreground text-lg font-black shadow-2xl transition-all hover:scale-105 active:scale-95 rounded-2xl glass-shiny border border-white/20">
                  <Link to="/contact">Get in Touch <ArrowRight className="h-5 w-5 ml-3" /></Link>
                </Button>
                <Link to="/services" className="text-teal-dark font-black tracking-widest uppercase text-xs hover:text-secondary transition-all flex items-center gap-2">
                  Explore Services <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-light py-20">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Our Values</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">What Drives Us</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {values.map((value) => (
              <div key={value.title} className="flex items-start gap-4">
                <CheckCircle2 className="h-6 w-6 text-primary mt-1 shrink-0" />
                <div>
                  <h3 className="font-display text-lg font-semibold mb-1">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA - Shinier */}
      <section className="py-24">
        <div className="container">
          <div className="gradient-teal rounded-[3rem] p-12 md:p-20 text-center text-primary-foreground relative overflow-hidden glass-shiny border border-white/10 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.3)] group">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(244,114,114,0.2)_0%,transparent_50%)] pointer-events-none" />
            <h2 className="text-4xl md:text-6xl font-display font-black mb-8 tracking-tighter leading-tight drop-shadow-lg">Join Our <span className="text-secondary">Community</span></h2>
            <p className="text-white/80 text-xl mb-12 max-w-2xl mx-auto leading-relaxed font-semibold">
              We're always looking for compassionate, dedicated caregivers to join the Reliance family. Apply today and make a difference in someone's life.
            </p>
            <Button asChild size="lg" className="h-18 px-14 bg-secondary hover:bg-white hover:text-primary text-secondary-foreground text-xl font-black shadow-2xl transition-all hover:scale-105 active:scale-95 rounded-2xl glass-shiny border border-white/20">
              <a href="https://www.reliancecaresolutions.com/contact" target="_blank" rel="noopener noreferrer">
                Apply Now <ArrowRight className="h-5 w-5 ml-3" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
