import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Youth Programs", to: "/youth" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top bar info - Glossy background */}
      <div className="bg-teal-dark/95 backdrop-blur-md py-2.5 px-4 border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/20 via-transparent to-secondary/20 opacity-30 pointer-events-none" />
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left relative z-10">
          <p className="text-[10px] md:text-xs font-black text-white uppercase tracking-[0.25em] drop-shadow-sm">
            Certified Ohio DODD Provider <span className="text-secondary mx-2">•</span> Serving 88 Counties
          </p>
          <div className="flex items-center gap-8">
            <a href="tel:4197040316" className="flex items-center gap-2 text-[10px] md:text-xs font-black text-white hover:text-secondary transition-all hover:scale-105">
              <Phone className="h-3.5 w-3.5 text-secondary" />
              419-704-0316
            </a>
            <a href="mailto:info@reliancecaresolutions.com" className="hidden sm:flex items-center gap-2 text-[10px] md:text-xs font-black text-white hover:text-secondary transition-all hover:scale-105">
              <Mail className="h-3.5 w-3.5 text-secondary" />
              info@reliancecaresolutions.com
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation menu - Glassmorphic */}
      <div className="bg-white/80 backdrop-blur-2xl border-b border-white/40 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)]">
        <div className="container flex h-24 items-center justify-between px-4 lg:px-8">
          <Link to="/" className="group transition-all active:scale-90 relative">
            <div className="flex flex-col">
              <span className="font-display text-3xl font-black text-primary tracking-tighter leading-none group-hover:text-teal-dark transition-colors drop-shadow-sm">
                RELIANCE
              </span>
              <span className="text-[0.6rem] font-black tracking-[0.5em] text-secondary uppercase leading-none mt-2 ml-0.5 whitespace-nowrap">
                Care Solutions
              </span>
            </div>
          </Link>

          {/* Nav links (desktop) */}
          <nav className="hidden lg:flex items-center gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative px-6 py-2.5 text-sm font-black tracking-widest uppercase transition-all duration-500 rounded-full group ${location.pathname === link.to
                  ? "text-primary bg-primary/10 shadow-[0_0_15px_rgba(45,90,86,0.1)]"
                  : "text-foreground/70 hover:text-primary hover:bg-primary/5"
                  }`}
              >
                {link.label}
                <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-secondary rounded-full transition-all duration-500 transform origin-center ${location.pathname === link.to ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0 group-hover:scale-x-50 group-hover:opacity-50"}`} />
              </Link>
            ))}

            <div className="ml-8 flex items-center gap-4">
              <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-black shadow-[0_15px_30px_-5px_rgba(244,114,114,0.4)] rounded-2xl px-10 h-14 overflow-hidden glass-shiny border border-white/20 transition-all hover:scale-105 active:scale-95">
                <Link to="/contact">Apply Now</Link>
              </Button>
            </div>
          </nav>

          {/* Mobile drawer toggle */}
          <button
            className="lg:hidden p-4 rounded-[1.25rem] bg-muted/80 backdrop-blur-md text-foreground transition-all hover:bg-muted active:scale-90 border border-white/40 shadow-xl"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile nav drawer */}
      {open && (
        <div className="lg:hidden animate-in fade-in slide-in-from-top-6 duration-500 absolute w-full bg-white/95 backdrop-blur-3xl border-b border-white/20 shadow-2xl py-12 px-8 space-y-10 z-[60]">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between px-8 py-6 rounded-[2rem] text-xl font-black transition-all border border-transparent shadow-sm ${location.pathname === link.to
                  ? "bg-primary text-primary-foreground shadow-2xl shadow-primary/30 border-primary/20"
                  : "text-foreground hover:bg-muted/50 hover:border-border/40"
                  }`}
              >
                {link.label}
                <ArrowRight className={`h-6 w-6 transition-transform ${location.pathname === link.to ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"}`} />
              </Link>
            ))}
          </div>
          <div className="pt-10 border-t border-border/40">
            <Button asChild className="w-full h-20 bg-secondary hover:bg-secondary/90 text-secondary-foreground text-xl font-black rounded-[2rem] shadow-2xl shadow-secondary/30 glass-shiny">
              <Link to="/contact" onClick={() => setOpen(false)}>Apply to Join the Team</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
