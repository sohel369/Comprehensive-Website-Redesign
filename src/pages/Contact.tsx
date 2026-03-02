import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  { icon: <Phone className="h-5 w-5" />, label: "Phone", value: "419-704-0316", href: "tel:4197040316" },
  { icon: <Mail className="h-5 w-5" />, label: "Email", value: "info@reliancecaresolutions.com", href: "mailto:info@reliancecaresolutions.com" },
  { icon: <MapPin className="h-5 w-5" />, label: "Location", value: "Toledo, Ohio & Northwest Ohio" },
  { icon: <Clock className="h-5 w-5" />, label: "Hours", value: "24/7 — 7 Days a Week" },
];

const Contact = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      toast({ title: "Message Sent", description: "Thank you for reaching out! We'll get back to you within 1-2 business days." });
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <Layout>
      <HeroSection
        title="We're Here for You, 24/7"
        subtitle="Have questions about our new youth programs or adult care? Reach out today for a confidential consultation and discover how we can support your family's journey."
        image="/images/hero-home.jpg"
        compact
      />

      <section className="py-24 relative overflow-hidden bg-white">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Form - Shinier */}
            <div className="bg-white/80 backdrop-blur-xl p-10 md:p-16 rounded-[3rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] border border-white relative overflow-hidden glass-shiny group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(244,114,114,0.05)_0%,transparent_50%)] pointer-events-none" />
              <div className="mb-12 relative z-10">
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 text-primary text-[0.7rem] font-black tracking-[0.25em] uppercase mb-8 border border-primary/20 shadow-sm backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                  Connect With Us
                </div>
                <h2 className="text-5xl md:text-6xl font-display font-black text-teal-dark mb-4 tracking-tighter leading-none">Send Us a <span className="text-primary italic">Message</span></h2>
                <p className="text-xl text-muted-foreground font-medium">Fill out the form below and our team will respond within 24 hours.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label htmlFor="name" className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-muted-foreground ml-2">Full Name</Label>
                    <Input id="name" name="name" placeholder="John Doe" required className="bg-muted/30 border-white shadow-inner h-14 rounded-2xl focus:bg-white focus:ring-secondary/20 focus:border-secondary transition-all text-lg font-semibold px-6" />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="phone" className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-muted-foreground ml-2">Phone Number</Label>
                    <Input id="phone" name="phone" placeholder="(419) 000-0000" className="bg-muted/30 border-white shadow-inner h-14 rounded-2xl focus:bg-white focus:ring-secondary/20 focus:border-secondary transition-all text-lg font-semibold px-6" />
                  </div>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="email" className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-muted-foreground ml-2">Email Address</Label>
                  <Input id="email" name="email" type="email" placeholder="john@example.com" required className="bg-muted/30 border-white shadow-inner h-14 rounded-2xl focus:bg-white focus:ring-secondary/20 focus:border-secondary transition-all text-lg font-semibold px-6" />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="subject" className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-muted-foreground ml-2">Subject</Label>
                  <Input id="subject" name="subject" placeholder="How can we help?" className="bg-muted/30 border-white shadow-inner h-14 rounded-2xl focus:bg-white focus:ring-secondary/20 focus:border-secondary transition-all text-lg font-semibold px-6" />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="message" className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-muted-foreground ml-2">Your Message</Label>
                  <Textarea id="message" name="message" placeholder="Tell us about your needs..." rows={5} required className="bg-muted/30 border-white shadow-inner rounded-2xl focus:bg-white focus:ring-secondary/20 focus:border-secondary transition-all text-lg font-semibold px-6 py-4" />
                </div>
                <Button type="submit" size="lg" className="w-full h-20 bg-primary hover:bg-white hover:text-primary text-primary-foreground text-xl font-black shadow-2xl transition-all hover:scale-[1.02] active:scale-95 rounded-2xl glass-shiny border border-white/20" disabled={submitting}>
                  {submitting ? "Sending Information..." : "Send Secure Message"}
                </Button>
              </form>
            </div>

            {/* Contact info - Shinier */}
            <div className="lg:py-8">
              <div className="mb-16">
                <h2 className="text-5xl md:text-6xl font-display font-black text-teal-dark mb-6 tracking-tighter leading-none">Direct <span className="text-secondary">Contact</span></h2>
                <p className="text-xl text-muted-foreground font-medium">We are available 24/7. Our clinical staff is always on call for your emergencies.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
                {contactInfo.map((item) => (
                  <Card key={item.label} className="bg-white/50 backdrop-blur-md border border-white hover:border-primary/20 transition-all hover:shadow-2xl rounded-[2rem] glass-shiny group/card overflow-hidden">
                    <CardContent className="p-8 flex flex-col items-start gap-6">
                      <div className="w-16 h-16 rounded-[1.25rem] bg-teal-ultra-light border border-teal-light flex items-center justify-center text-primary group-hover/card:bg-primary group-hover/card:text-white transition-all duration-700 shadow-sm group-hover/card:scale-110 group-hover/card:rotate-6">
                        {item.icon}
                      </div>
                      <div>
                        <div className="text-[0.65rem] font-black text-secondary uppercase tracking-[0.3em] mb-2">{item.label}</div>
                        {item.href ? (
                          <a href={item.href} className="text-2xl font-black text-teal-dark hover:text-primary transition-colors tracking-tight">
                            {item.value}
                          </a>
                        ) : (
                          <div className="text-2xl font-black text-teal-dark tracking-tight">{item.value}</div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="p-12 rounded-[3.5rem] bg-teal-dark text-white relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)] glass-shiny border border-white/10">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,transparent_70%)] -mr-20 -mt-20" />
                <h3 className="text-3xl font-display font-black mb-6 relative z-10 tracking-tighter">Statewide Service Presence</h3>
                <p className="text-white/80 text-lg leading-relaxed relative z-10 mb-10 font-medium">
                  Reliance Care Solutions is certified in <span className="text-secondary font-black">all 88 Ohio counties</span>. Our infrastructure is designed for high-quality statewide caregiving.
                </p>
                <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-white/10 border border-white/20 text-secondary font-black uppercase tracking-[0.25em] text-[0.7rem] relative z-10 shadow-xl backdrop-blur-md">
                  <MapPin className="h-4 w-4" />
                  Serving Northwest Ohio & Beyond
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
