import { motion } from 'motion/react';
import { ChevronDown, Play } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/indian-wedding-grand/1920/1080?brightness=0.6"
          alt="Indian Wedding Photography"
          className="w-full h-full object-cover scale-105 animate-slow-zoom"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80 dark:from-black/70 dark:via-black/50 dark:to-black/90" />
        <div className="absolute inset-0 bg-white/10 dark:bg-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-4xl mx-auto"
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.2em' }}
            animate={{ opacity: 1, letterSpacing: '0.5em' }}
            transition={{ delay: 0.2, duration: 1 }}
            className="text-amber-500 text-sm md:text-base font-bold uppercase tracking-[0.5em] mb-6 block"
          >
            CAPTURING TIMELESS EMOTIONS
          </motion.span>
          
          <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-8 leading-tight tracking-tighter">
            Shivam <span className="text-amber-500">Sharma</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-gray-300 font-light mb-12 max-w-2xl mx-auto leading-relaxed">
            Premium wedding & event photography that tells your unique story with elegance and soul.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.a
              href="#portfolio"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-4 rounded-full text-lg font-bold transition-all shadow-xl shadow-amber-900/20 w-full sm:w-auto"
            >
              VIEW PORTFOLIO
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 text-white font-bold group w-full sm:w-auto justify-center"
            >
              <div className="w-12 h-12 rounded-full border-2 border-white/30 flex items-center justify-center group-hover:border-amber-500 group-hover:bg-amber-500 transition-all">
                <Play className="w-5 h-5 fill-current" />
              </div>
              WATCH SHOWREEL
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-xs uppercase tracking-widest font-medium opacity-60">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="w-6 h-6 text-amber-500" />
        </motion.div>
      </motion.div>
    </section>
  );
}
