import { motion } from 'motion/react';
import { Award, Camera, Heart, Star } from 'lucide-react';

const STATS = [
  { icon: Camera, label: 'Weddings Captured', value: '250+' },
  { icon: Award, label: 'Awards Won', value: '15+' },
  { icon: Heart, label: 'Happy Couples', value: '500+' },
  { icon: Star, label: 'Years Experience', value: '12+' },
];

export function About() {
  return (
    <section id="about" className="py-24 bg-white dark:bg-black relative overflow-hidden transition-colors duration-500">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-900/5 dark:bg-amber-900/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-maroon-900/5 dark:bg-maroon-900/10 blur-3xl rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-black/5 dark:border-white/10 aspect-[4/5]">
              <img
                src="https://picsum.photos/seed/indian-photographer/800/1000"
                alt="Shivam Sharma"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Experience Badge */}
            <div className="absolute -bottom-10 -right-10 bg-amber-600 text-white p-8 rounded-2xl shadow-2xl z-20 hidden md:block">
              <span className="text-5xl font-bold block mb-1">12</span>
              <span className="text-sm font-bold uppercase tracking-widest opacity-80">Years of Excellence</span>
            </div>
            {/* Background Frame */}
            <div className="absolute -top-6 -left-6 w-full h-full border-2 border-amber-600/30 rounded-2xl -z-10" />
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-amber-500 font-bold uppercase tracking-[0.3em] text-sm mb-4 block">THE VISIONARY</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-black dark:text-white mb-8 leading-tight">
              Capturing the <span className="italic text-amber-500">Soul</span> of Every Moment.
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              Based in Mumbai, Shivam Sharma is a world-renowned photographer specializing in luxury Indian weddings and high-profile events. With a career spanning over a decade, Shivam has developed a unique style that blends cinematic grandeur with raw, emotional intimacy.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-12 leading-relaxed">
              His philosophy is simple: every couple has a unique story, and his mission is to tell it through timeless imagery that resonates across generations.
            </p>

            <div className="grid grid-cols-2 gap-8">
              {STATS.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col gap-2"
                >
                  <stat.icon className="w-8 h-8 text-amber-500 mb-2" />
                  <span className="text-3xl font-bold text-black dark:text-white">{stat.value}</span>
                  <span className="text-sm text-gray-500 uppercase tracking-widest font-medium">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
