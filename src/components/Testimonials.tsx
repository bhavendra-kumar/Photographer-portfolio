import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white dark:bg-black relative transition-colors duration-500">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-amber-500 font-bold uppercase tracking-[0.3em] text-sm mb-4 block"
          >
            CLIENT LOVE
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif font-bold text-black dark:text-white mb-6"
          >
            What They <span className="text-amber-500">Say</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative bg-black/5 dark:bg-white/5 backdrop-blur-sm p-12 rounded-3xl border border-black/5 dark:border-white/10 group hover:border-amber-500/30 transition-all duration-500"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-amber-500/10 dark:text-amber-500/20 group-hover:text-amber-500 transition-colors duration-500" />
              
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-5 h-5 text-amber-500 fill-current" />
                ))}
              </div>

              <p className="text-xl text-gray-600 dark:text-gray-300 italic mb-8 leading-relaxed font-light">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-amber-500/30">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="text-black dark:text-white font-bold text-lg">{testimonial.name}</h4>
                  <span className="text-amber-500 text-sm font-medium uppercase tracking-widest">
                    {testimonial.role}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
