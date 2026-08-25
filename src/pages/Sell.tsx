import { PlusCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Sell() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex-1 flex flex-col max-w-[1280px] mx-auto w-full px-4 md:px-10 py-8 mt-16"
    >
      <section className="relative rounded-xl overflow-hidden shadow-sm h-64 md:h-80 flex items-center bg-surface-container-high border border-outline-variant/30">
        <div className="absolute inset-0 z-0">
          <div className="bg-cover bg-center w-full h-full opacity-60" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDvMmGovAJSUwK9-L9-olVJsEW1Wl_KbtE1Dlqzc3n3sGIMtedM81GYzmlwWFFiz7cNEjq4xpIflhYI8A9BoMcPw-4DVEqaplzGRteBo_joIComv16-zhjuOEOwpbugAT8uMQN247JROvfC1QP_51wUZ4q6d4tjQOIqp8OsICV95WD1Zsw4iQgcVzVIB0yo1f25k9FDBixb6OoNunzlzzldUM4qSFSD600hvkOTEKmJPcHpME5eRVxQ')" }}></div>
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
        </div>
        <div className="relative z-10 p-6 md:p-10 max-w-2xl">
          <h1 className="font-display text-3xl md:text-5xl text-primary mb-3 font-bold">The Reliable Agricultural Marketplace</h1>
          <p className="font-body text-lg text-on-surface-variant mb-6">Buy, sell, and trade second-hand machinery with confidence. Quality equipment for precision farming.</p>
          <div className="flex gap-4">
            <button className="bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container font-label text-sm px-6 py-3 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 flex items-center gap-2 -translate-y-0.5 hover:-translate-y-1">
              <PlusCircle size={20} />
              Sell Your Machinery
            </button>
            <button className="border-2 border-primary text-primary hover:bg-surface-container-lowest font-label text-sm px-6 py-3 rounded-xl transition-all duration-200 bg-surface/50 backdrop-blur">
              Browse Listings
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
