import { motion } from 'motion/react';

export default function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1542314831-c6a4d14ffa9f?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&q=80&w=800",
  ];

  return (
    <section className="py-32 bg-[#F9F8F6]">
      <div className="max-w-[90rem] mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
        >
          <div>
            <h2 className="text-4xl lg:text-5xl font-serif text-[#1A1A1A] mb-4 font-light">A Környék</h2>
            <p className="text-[#1A1A1A]/60 font-light max-w-xl">Fedezze fel a Balaton-felvidék utánozhatatlan hangulatát, a történelmi borvidékeket és a páratlan természeti szépségeket.</p>
          </div>
          <a 
            href="#contact"
            className="hidden md:inline-block border border-[#1A1A1A]/20 text-[#1A1A1A] hover:border-[#1A1A1A] transition-colors duration-500 px-8 py-4 text-xs tracking-[0.2em] uppercase font-medium"
          >
            Kérjen tájékoztatót
          </a>
        </motion.div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-1 sm:gap-2">
          {images.map((src, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              className="aspect-square overflow-hidden bg-[#E5E5E5] group"
            >
              <img 
                src={src} 
                alt={`Balaton környéke ${idx + 1}`} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out opacity-90 group-hover:opacity-100" 
                referrerPolicy="no-referrer" 
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
