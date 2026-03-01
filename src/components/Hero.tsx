import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-[85vh] min-h-[600px] bg-[#1A1A1A] text-white overflow-hidden flex items-center">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=2000" 
          alt="Balaton panoráma" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/30 via-transparent to-[#1A1A1A]/90"></div>
      </div>
      
      <div className="relative z-10 w-full max-w-[90rem] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="max-w-3xl"
        >
          <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-[1.1] font-light">
            Kivételes<br />Balatoni Birtokok
          </h1>
          <p className="text-lg md:text-xl text-white/80 font-light mb-12 max-w-xl leading-relaxed">
            Fedezze fel ezt a három egyedülálló, panorámás építési területet az északi parton, és építse fel álmai otthonát a természet lágy ölén.
          </p>
          <a 
            href="#contact"
            className="inline-block bg-white text-[#1A1A1A] hover:bg-stone-200 transition-colors duration-500 px-10 py-5 text-xs tracking-[0.2em] uppercase font-medium"
          >
            Érdeklődés
          </a>
        </motion.div>
      </div>
    </section>
  );
}
