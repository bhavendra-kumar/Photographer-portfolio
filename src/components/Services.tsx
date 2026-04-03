import { motion } from 'motion/react';
import { Camera, User, Calendar, CheckCircle2, MessageSquare, Star } from 'lucide-react';
import { SERVICES } from '../constants';

const ICON_MAP: Record<string, any> = {
  Camera: Camera,
  User: User,
  Calendar: Calendar,
};

export function Services() {
  return (
    <section id="services" className="py-24 bg-white dark:bg-black relative overflow-hidden transition-colors duration-500">
      {/* Background Decorative Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-serif font-bold text-black/5 dark:text-white/5 select-none pointer-events-none whitespace-nowrap">
        SERVICES
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-amber-500 font-bold uppercase tracking-[0.3em] text-sm mb-4 block"
          >
            OUR OFFERINGS
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif font-bold text-black dark:text-white mb-6"
          >
            Tailored <span className="text-amber-500">Experiences</span>
          </motion.h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
            We offer a range of premium photography services designed to capture your most important moments with artistic precision.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="bg-black/5 dark:bg-white/5 backdrop-blur-sm border border-black/5 dark:border-white/10 p-10 rounded-3xl group hover:border-amber-500/50 transition-all duration-500"
              >
                <div className="w-16 h-16 bg-amber-600/20 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-amber-600 transition-colors duration-500">
                  <Icon className="w-8 h-8 text-amber-500 group-hover:text-white transition-colors duration-500" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-black dark:text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                  {service.description}
                </p>
                <div className="space-y-3 mb-8">
                  {['High-Res Digital Files', 'Professional Editing', 'Online Gallery'].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-amber-500" />
                      {item}
                    </div>
                  ))}
                </div>
                <div className="pt-8 border-t border-black/10 dark:border-white/10">
                  <span className="text-amber-500 font-bold text-xl block mb-4">
                    {service.priceHint}
                  </span>
                  <button className="w-full bg-black/5 dark:bg-white/10 hover:bg-amber-600 text-black dark:text-white hover:text-white font-bold py-3 rounded-xl transition-all uppercase tracking-widest text-xs">
                    INQUIRE NOW
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Feedback Section */}
        <div className="mt-24 pt-24 border-t border-black/10 dark:border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
            <div>
              <h3 className="text-3xl font-serif font-bold text-black dark:text-white mb-2">Service Feedback</h3>
              <p className="text-gray-600 dark:text-gray-400">Hear from our clients about their experience with our services.</p>
            </div>
            <button 
              onClick={() => alert('Thank you for your interest! The feedback form will be available soon.')}
              className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg shadow-amber-900/20 flex items-center gap-2"
            >
              <MessageSquare className="w-5 h-5" />
              GIVE FEEDBACK
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                name: "Anjali Mehta",
                rating: 5,
                comment: "The wedding cinematography service was beyond my expectations. Shivam and his team are true professionals!",
                date: "2 weeks ago"
              },
              {
                name: "Rohan Kapoor",
                rating: 5,
                comment: "Excellent event coverage. The photos were delivered on time and the quality is outstanding. Highly recommended!",
                date: "1 month ago"
              }
            ].map((feedback, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-black/5 dark:bg-white/5 p-8 rounded-2xl border border-black/5 dark:border-white/10 group hover:border-amber-500/30 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1">
                    {[...Array(feedback.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-500 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-gray-500 uppercase tracking-widest">{feedback.date}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 italic mb-4 leading-relaxed">"{feedback.comment}"</p>
                <span className="text-black dark:text-white font-bold uppercase tracking-widest text-xs">— {feedback.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
