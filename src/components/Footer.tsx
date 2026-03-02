import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-teal-dark text-white overflow-hidden relative border-t border-white/5">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-secondary/5 to-transparent pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-secondary/40 to-transparent" />

      <div className="container relative z-10 pt-24 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-12 mb-20">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-10">
            <Link to="/" className="inline-block group">
              <div className="flex flex-col">
                <span className="font-display text-4xl font-black text-white tracking-tighter leading-none group-hover:text-secondary transition-colors">
                  RELIANCE
                </span>
                <span className="text-[0.65rem] font-black tracking-[0.6em] text-secondary uppercase leading-none mt-2.5">
                  Care Solutions
                </span>
              </div>
            </Link>
            <p className="text-white/60 text-lg leading-relaxed max-w-sm font-medium">
              Elevating the standard of home care with unwavering compassion, professional expertise, and a commitment to clinical excellence across Northwest Ohio.
            </p>
            <div className="flex gap-5">
              {[
                { name: 'Facebook', icon: 'FB' },
                { name: 'Instagram', icon: 'IN' },
                { name: 'LinkedIn', icon: 'LI' }
              ].map((social) => (
                <div key={social.name} className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-secondary hover:border-secondary hover:text-white text-white/40 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-secondary/20">
                  <span className="text-xs font-black tracking-widest">{social.icon}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-black uppercase tracking-[0.25em] text-secondary mb-10">Navigation</h4>
            <ul className="space-y-5">
              {[
                { label: "Home", to: "/" },
                { label: "Our Services", to: "/services" },
                { label: "Youth Programs", to: "/youth" },
                { label: "About Us", to: "/about" },
                { label: "Contact", to: "/contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-white/70 hover:text-white transition-all flex items-center group font-bold tracking-tight">
                    <span className="w-0 group-hover:w-3 h-1 bg-secondary mr-0 group-hover:mr-3 transition-all duration-300 rounded-full" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-black uppercase tracking-[0.25em] text-secondary mb-10">Our Programs</h4>
            <ul className="space-y-5">
              {[
                "Respite & Adult Day Care",
                "Youth Group Home Services",
                "Vocational Rehabilitation",
                "Equine-Assisted Therapy",
                "On-Call Clinical Nursing",
                "Certified CANS Assessments"
              ].map((service) => (
                <li key={service} className="text-white/70 font-bold hover:text-white transition-colors cursor-default flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover:bg-secondary" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-black uppercase tracking-[0.25em] text-secondary mb-10">Connect</h4>
            <div className="space-y-8">
              <a href="tel:4197040316" className="flex items-center gap-5 group">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all duration-300 shadow-lg">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-1">Call Us 24/7</div>
                  <div className="text-xl font-bold group-hover:text-secondary transition-colors">419-704-0316</div>
                </div>
              </a>
              <a href="mailto:info@reliancecaresolutions.com" className="flex items-center gap-5 group">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all duration-300 shadow-lg">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-1">Email Our Office</div>
                  <div className="text-lg font-bold group-hover:text-secondary transition-colors truncate max-w-[180px]">info@reliancecaresolutions.com</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/30">
            &copy; {new Date().getFullYear()} <span className="text-white/50">Reliance Care Solutions</span>. Excellence in Caregiving.
          </p>
          <div className="flex gap-10">
            {["Privacy Policy", "Terms of Service", "Sitemap"].map((item) => (
              <span key={item} className="text-[11px] font-black uppercase tracking-[0.2em] text-white/30 hover:text-white transition-colors cursor-pointer">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
