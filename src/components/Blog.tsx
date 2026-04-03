import { motion } from 'motion/react';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../constants';

export function Blog() {
  return (
    <section id="blog" className="py-24 bg-white dark:bg-black relative transition-colors duration-500">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-amber-500 font-bold uppercase tracking-[0.3em] text-sm mb-4 block"
          >
            OUR STORIES
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif font-bold text-black dark:text-white mb-6"
          >
            Insights & <span className="text-amber-500">Inspiration</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {BLOG_POSTS.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-3xl mb-8">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6 bg-amber-600 text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
                  Photography Tips
                </div>
              </div>

              <div className="flex items-center gap-6 text-sm text-gray-500 mb-4 uppercase tracking-widest font-bold">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-500" />
                  {post.date}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-500" />
                  5 Min Read
                </div>
              </div>

              <h3 className="text-3xl font-serif font-bold text-black dark:text-white mb-4 group-hover:text-amber-500 transition-colors duration-300">
                {post.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-lg mb-8 leading-relaxed">
                {post.excerpt}
              </p>

              <button className="flex items-center gap-3 text-black dark:text-white font-bold uppercase tracking-widest text-sm group-hover:gap-5 transition-all duration-300">
                READ STORY
                <ArrowRight className="w-5 h-5 text-amber-500" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
