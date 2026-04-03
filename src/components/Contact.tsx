import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd send this to a backend
    alert('Thank you for your message! Shivam will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', eventDate: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-black relative overflow-hidden transition-colors duration-500">
      {/* Background Gradient */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white dark:from-black via-amber-900/5 dark:via-maroon-900/10 to-white dark:to-black pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-amber-500 font-bold uppercase tracking-[0.3em] text-sm mb-4 block">GET IN TOUCH</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-black dark:text-white mb-8 leading-tight">
              Let's Create <span className="text-amber-500 italic">Magic</span> Together.
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-12 leading-relaxed">
              Ready to tell your story? Whether it's a grand wedding or an intimate portrait session, we're here to capture the moments that matter most.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-14 h-14 bg-black/5 dark:bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-amber-600 transition-all duration-500">
                  <Mail className="w-6 h-6 text-amber-500 group-hover:text-white transition-colors duration-500" />
                </div>
                <div>
                  <span className="text-gray-500 text-xs uppercase tracking-widest font-bold block mb-1">Email Us</span>
                  <span className="text-black dark:text-white text-xl font-medium group-hover:text-amber-500 transition-colors">hello@shivamsharma.com</span>
                </div>
              </div>

              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-14 h-14 bg-black/5 dark:bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-amber-600 transition-all duration-500">
                  <Phone className="w-6 h-6 text-amber-500 group-hover:text-white transition-colors duration-500" />
                </div>
                <div>
                  <span className="text-gray-500 text-xs uppercase tracking-widest font-bold block mb-1">Call Us</span>
                  <span className="text-black dark:text-white text-xl font-medium group-hover:text-amber-500 transition-colors">+91 98765 43210</span>
                </div>
              </div>

              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-14 h-14 bg-black/5 dark:bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-amber-600 transition-all duration-500">
                  <MapPin className="w-6 h-6 text-amber-500 group-hover:text-white transition-colors duration-500" />
                </div>
                <div>
                  <span className="text-gray-500 text-xs uppercase tracking-widest font-bold block mb-1">Our Studio</span>
                  <span className="text-black dark:text-white text-xl font-medium group-hover:text-amber-500 transition-colors">Bandra West, Mumbai, India</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full font-bold transition-all shadow-xl shadow-green-900/20"
              >
                <MessageCircle className="w-6 h-6" />
                WHATSAPP US
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-black/5 dark:bg-white/5 backdrop-blur-sm p-10 md:p-12 rounded-3xl border border-black/5 dark:border-white/10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-6 py-4 text-black dark:text-white focus:outline-none focus:border-amber-500 transition-colors"
                    placeholder="Shivam Sharma"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-6 py-4 text-black dark:text-white focus:outline-none focus:border-amber-500 transition-colors"
                    placeholder="hello@example.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-6 py-4 text-black dark:text-white focus:outline-none focus:border-amber-500 transition-colors"
                    placeholder="+91 00000 00000"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Event Date</label>
                  <input
                    type="date"
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                    className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-6 py-4 text-black dark:text-white focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Your Message</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-6 py-4 text-black dark:text-white focus:outline-none focus:border-amber-500 transition-colors resize-none"
                  placeholder="Tell us about your event..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-5 rounded-xl transition-all flex items-center justify-center gap-3 shadow-xl shadow-amber-900/20 uppercase tracking-widest"
              >
                <Send className="w-5 h-5" />
                SEND MESSAGE
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
