import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../constants';
import { Category, PortfolioItem } from '../types';
import { cn } from '../lib/utils';

const CATEGORIES: Category[] = ['All', 'Wedding', 'Event', 'Portrait', 'Editorial'];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredItems = PORTFOLIO_ITEMS.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  return (
    <section id="portfolio" className="py-24 bg-white dark:bg-black relative transition-colors duration-500">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-amber-500 font-bold uppercase tracking-[0.3em] text-sm mb-4 block"
          >
            OUR GALLERY
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif font-bold text-black dark:text-white mb-12"
          >
            Timeless <span className="text-amber-500">Masterpieces</span>
          </motion.h2>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all',
                  activeCategory === category
                    ? 'bg-amber-600 text-white shadow-lg shadow-amber-900/20'
                    : 'bg-black/5 dark:bg-white/5 text-gray-500 dark:text-gray-400 hover:bg-black/10 dark:hover:bg-white/10 hover:text-black dark:hover:text-white'
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry-like Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:saturate-125"
                  referrerPolicy="no-referrer"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <span className="text-amber-500 text-xs font-bold uppercase tracking-widest mb-2">
                    {item.category}
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-300 line-clamp-2 mb-4">
                    {item.description}
                  </p>
                  <div className="flex items-center gap-2 text-white font-bold text-xs uppercase tracking-widest">
                    <Maximize2 className="w-4 h-4 text-amber-500" />
                    View Full Image
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View More Button */}
        <div className="mt-16 text-center">
          <button className="border border-black/20 dark:border-white/20 hover:border-amber-500 text-black dark:text-white px-10 py-4 rounded-full text-lg font-bold transition-all hover:text-amber-500">
            LOAD MORE STORIES
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-6 md:p-12"
            onClick={() => setSelectedItem(null)}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute top-8 right-8 text-white hover:text-amber-500 transition-colors"
              onClick={() => setSelectedItem(null)}
            >
              <X className="w-10 h-10" />
            </motion.button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-6xl w-full h-full flex flex-col md:flex-row gap-8 items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full h-full max-h-[80vh] md:w-2/3 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={selectedItem.imageUrl}
                  alt={selectedItem.title}
                  className="w-full h-full object-contain bg-black/50"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="w-full md:w-1/3 text-left">
                <span className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-4 block">
                  {selectedItem.category}
                </span>
                <h3 className="text-4xl font-serif font-bold text-white mb-6">
                  {selectedItem.title}
                </h3>
                <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                  {selectedItem.description}
                </p>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-full font-bold transition-all"
                >
                  CLOSE PREVIEW
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
