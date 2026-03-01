import { motion } from 'motion/react';

export default function ContactForm() {
  return (
    <section id="contact" className="py-32 px-6 lg:px-12 bg-[#1A1A1A] text-white">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-serif mb-6 font-light">Kezdje el a jövőjét építeni</h2>
          <p className="text-white/60 text-lg font-light max-w-xl mx-auto">
            Kérjük, adja meg elérhetőségeit, és privát tanácsadónk hamarosan felveszi Önnel a kapcsolatot.
          </p>
        </div>
        
        <form className="space-y-8 max-w-2xl mx-auto" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-xs uppercase tracking-[0.15em] text-white/60 mb-2">Név</label>
              <input 
                type="text" 
                className="w-full bg-transparent border-b border-white/20 py-3 focus:outline-none focus:border-white transition-colors text-white rounded-none" 
                placeholder="Kovács János" 
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.15em] text-white/60 mb-2">Telefonszám</label>
              <input 
                type="tel" 
                className="w-full bg-transparent border-b border-white/20 py-3 focus:outline-none focus:border-white transition-colors text-white rounded-none" 
                placeholder="+36 30 123 4567" 
              />
            </div>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.15em] text-white/60 mb-2">Email cím</label>
            <input 
              type="email" 
              className="w-full bg-transparent border-b border-white/20 py-3 focus:outline-none focus:border-white transition-colors text-white rounded-none" 
              placeholder="janos@pelda.hu" 
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.15em] text-white/60 mb-2">Üzenet</label>
            <textarea 
              rows={3} 
              className="w-full bg-transparent border-b border-white/20 py-3 focus:outline-none focus:border-white transition-colors text-white resize-none rounded-none" 
              placeholder="Melyik telek érdekli?"
            ></textarea>
          </div>
          <div className="pt-8 text-center">
            <button 
              type="submit" 
              className="bg-white text-[#1A1A1A] hover:bg-stone-200 transition-colors duration-500 px-12 py-5 text-xs tracking-[0.2em] uppercase font-medium"
            >
              Ajánlatkérés elküldése
            </button>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
