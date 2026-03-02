import { ReactNode } from "react";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  image: string;
  children?: ReactNode;
  compact?: boolean;
}

const HeroSection = ({ title, subtitle, image, children, compact }: HeroSectionProps) => {
  return (
    <section className={`relative overflow-hidden ${compact ? "min-h-[500px]" : "min-h-[90vh]"} flex items-center`}>
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={image}
          alt=""
          className="w-full h-full object-cover transition-transform duration-[20s] ease-out scale-100 animate-[subtle-zoom_20s_infinite_alternate]"
          loading="eager"
        />
        {/* Shiny Glossy Overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-dark/95 via-teal-dark/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.1)_0%,transparent_70%)] z-15 pointer-events-none" />
        <div className="absolute inset-0 backdrop-blur-[1px] z-10" />
        <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-background via-background/40 to-transparent z-20" />
      </div>

      <div className="relative container z-30 py-20">
        <div className="max-w-4xl animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-xl text-white text-[0.75rem] font-bold tracking-[0.3em] uppercase mb-10 border border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse shadow-[0_0_10px_rgba(244,114,114,0.8)]" />
            Reliance Care Solutions
          </div>
          <h1 className={`font-display font-black text-white mb-10 leading-[0.95] tracking-tighter ${compact ? "text-5xl md:text-7xl" : "text-6xl md:text-8xl lg:text-9xl"}`}>
            {title.split(' ').map((word, i) => (
              <span key={i} className={word.toLowerCase() === 'care' || word.toLowerCase() === 'tailored' ? 'text-secondary drop-shadow-[0_0_30px_rgba(244,114,114,0.3)]' : ''}>
                {word}{' '}
              </span>
            ))}
          </h1>
          <p className={`text-white/90 leading-relaxed font-body font-semibold max-w-2xl drop-shadow-md ${compact ? "text-xl" : "text-2xl md:text-3xl"}`}>
            {subtitle}
          </p>
          {children && (
            <div className="mt-14 flex flex-wrap gap-6">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
