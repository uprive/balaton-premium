import { MapPin } from 'lucide-react';
import { motion } from 'motion/react';

interface KPI {
  label: string;
  value: string;
}

interface PlotSectionProps {
  id: string;
  title: string;
  address: string;
  description: string;
  mapQuery: string;
  videoUrl: string;
  kpis: KPI[];
  reversed?: boolean;
}

export default function PlotSection({ id, title, address, description, mapQuery, videoUrl, kpis, reversed }: PlotSectionProps) {
  return (
    <section id={id} className="py-24 px-6 lg:px-12 max-w-[90rem] mx-auto border-b border-[#1A1A1A]/10 last:border-0">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`flex flex-col lg:flex-row gap-16 items-center ${reversed ? 'lg:flex-row-reverse' : ''}`}
      >
        {/* Video Side */}
        <div className="w-full lg:w-7/12">
          <div className="aspect-[16/9] overflow-hidden bg-[#E5E5E5] relative group">
            <video 
              src={videoUrl} 
              className="w-full h-full object-cover"
              controls
              muted
              loop
              playsInline
              poster={`https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=800`}
            />
          </div>
        </div>

        {/* Content Side */}
        <div className="w-full lg:w-5/12 flex flex-col justify-center">
          <div className="mb-8">
            <div className="flex items-center gap-2 text-[#1A1A1A]/60 mb-4">
              <MapPin className="w-4 h-4" />
              <span className="text-xs uppercase tracking-[0.15em]">{address}</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-serif text-[#1A1A1A] mb-6 leading-[1.1] font-light">{title}</h2>
            <p className="text-[#1A1A1A]/70 font-light leading-relaxed">
              {description}
            </p>
          </div>

          <div className="flex flex-col border-t border-[#1A1A1A]/10 mb-10">
            {kpis.map((kpi, idx) => (
              <div key={idx} className="flex justify-between items-center py-4 border-b border-[#1A1A1A]/10">
                <span className="text-xs uppercase tracking-[0.15em] text-[#1A1A1A]/60">{kpi.label}</span>
                <span className="text-sm font-medium text-[#1A1A1A]">{kpi.value}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <a 
              href="#contact"
              className="w-full sm:w-auto text-center bg-[#1A1A1A] text-white hover:bg-black transition-colors duration-500 px-10 py-4 text-xs tracking-[0.2em] uppercase font-medium"
            >
              Érdekel ez a telek
            </a>
            <a 
              href={`https://maps.google.com/?q=${encodeURIComponent(mapQuery)}`}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto text-center border border-[#1A1A1A]/20 text-[#1A1A1A] hover:border-[#1A1A1A] transition-colors duration-500 px-10 py-4 text-xs tracking-[0.2em] uppercase font-medium"
            >
              Térkép megnyitása
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
