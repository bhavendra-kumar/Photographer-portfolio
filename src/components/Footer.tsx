import { Camera, Instagram, Facebook, Twitter, Youtube, Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-black border-t border-black/5 dark:border-white/10 pt-20 pb-10 transition-colors duration-500">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-black dark:text-white font-serif text-3xl tracking-tighter">
              <Camera className="w-10 h-10 text-amber-500" />
              <span className="font-bold">SHIVAM</span>
              <span className="font-light text-amber-500">SHARMA</span>
            </div>
            <p className="text-gray-600 dark:text-gray-500 leading-relaxed max-w-xs">
              Capturing the most precious moments of your life with artistic vision and emotional depth. Based in Mumbai, serving worldwide.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 bg-black/5 dark:bg-white/5 rounded-full flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-amber-600 hover:text-white transition-all duration-300"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-black dark:text-white font-bold uppercase tracking-widest text-sm mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {['About Shivam', 'Our Portfolio', 'Photography Services', 'Latest Stories', 'Book a Session'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-600 dark:text-gray-500 hover:text-amber-500 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-black dark:text-white font-bold uppercase tracking-widest text-sm mb-8">Categories</h4>
            <ul className="space-y-4">
              {['Wedding Photography', 'Corporate Events', 'Portrait Sessions', 'Fashion Editorial', 'Pre-Wedding Shoots'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-600 dark:text-gray-500 hover:text-amber-500 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-black dark:text-white font-bold uppercase tracking-widest text-sm mb-8">Newsletter</h4>
            <p className="text-gray-600 dark:text-gray-500 mb-6">Subscribe to get the latest photography tips and updates.</p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-lg px-4 py-2 text-black dark:text-white focus:outline-none focus:border-amber-500 w-full"
              />
              <button className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg transition-all">
                JOIN
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-black/5 dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-gray-500 text-sm">
          <p>© {currentYear} Shivam Sharma Photography. All Rights Reserved.</p>
          <div className="flex items-center gap-2">
            Made with <Heart className="w-4 h-4 text-maroon-500 fill-current" /> in India
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white dark:hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
