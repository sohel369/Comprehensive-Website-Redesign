import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  index?: number;
}

const ServiceCard = ({ icon, title, description, index }: ServiceCardProps) => {
  return (
    <Card className="group relative overflow-hidden bg-white/[0.03] backdrop-blur-2xl hover:bg-white transition-all duration-700 border-white/10 hover:border-secondary/40 h-full hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)] rounded-[2.5rem] glass-shiny border-t-white/20">
      {/* Background numbering for luxury feel */}
      {index !== undefined && (
        <div className="absolute top-10 right-10 text-[8rem] font-black leading-none text-white/[0.03] select-none group-hover:text-white/[0.07] transition-all duration-700 tracking-tighter">
          {String(index + 1).padStart(2, '0')}
        </div>
      )}

      <div className="absolute top-0 right-0 w-48 h-48 bg-[radial-gradient(circle_at_100%_0%,rgba(244,114,114,0.15)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      <CardContent className="p-12 relative z-10">
        <div className="w-20 h-20 rounded-3xl bg-secondary/10 border border-secondary/20 flex items-center justify-center mb-10 group-hover:bg-secondary group-hover:text-secondary-foreground group-hover:scale-110 group-hover:rotate-12 transition-all duration-700 shadow-[0_15px_30px_-5px_rgba(244,114,114,0.3)] text-secondary group-hover:shadow-[0_20px_40px_-5px_rgba(244,114,114,0.5)]">
          <div className="transform scale-125">{icon}</div>
        </div>

        <h3 className="font-display text-3xl font-black mb-6 text-white group-hover:text-teal-dark transition-colors tracking-tighter leading-none">
          {title}
        </h3>

        <p className="text-[1.1rem] text-white/50 leading-relaxed group-hover:text-teal-dark/70 transition-all duration-500 font-medium mb-10 max-w-[90%]">
          {description}
        </p>

        <div className="flex items-center text-xs font-black text-secondary group-active:scale-95 transition-transform uppercase tracking-[0.3em] group/link">
          <span className="relative">
            Explore Service
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-secondary group-hover:w-full transition-all duration-500" />
          </span>
          <ArrowRight className="ml-3 h-5 w-5 transform group-hover:translate-x-3 transition-transform duration-500" />
        </div>
      </CardContent>
    </Card>
  );
};

export default ServiceCard;
