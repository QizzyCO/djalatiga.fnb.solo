
import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-[#4b2c20] relative overflow-hidden">
      {/* Decorative quotes */}
      <Quote className="absolute top-20 left-10 text-white/5" size={120} />
      <Quote className="absolute bottom-20 right-10 text-white/5 rotate-180" size={120} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-white text-3xl md:text-5xl font-serif font-bold mb-4">Apa Kata Pelanggan?</h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto"></div>
        </div>

        <div className="relative h-80">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={24} 
                    className={i < Math.floor(TESTIMONIALS[currentIndex].rating) ? "text-yellow-400 fill-current" : "text-gray-500"} 
                  />
                ))}
              </div>
              <p className="text-xl md:text-2xl text-white italic font-light mb-8 leading-relaxed">
                "{TESTIMONIALS[currentIndex].comment}"
              </p>
              <h4 className="text-orange-500 font-bold text-lg">{TESTIMONIALS[currentIndex].name}</h4>
              <p className="text-white/60 text-sm mt-1">Verified Customer</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-3 mt-8">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-3 h-3 rounded-full transition-all ${currentIndex === i ? 'bg-orange-500 w-8' : 'bg-white/20'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
