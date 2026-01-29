
import React from 'react';
import { ChevronRight, MapPin, Coffee } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/p/AF1QipNaJJm--i1RvRIonpVuGQXRxNfzQ36TWwI7vWNF=w1920-h1080-k-no")' }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <img 
            className="w-24 h-24 mx-auto mb-8 rounded-full border-4 border-white/20 shadow-xl"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOiA2BLoGFcPd9_rTR7-14wN_4PAYVpliNOA&s" 
            alt="DJALATIGA Logo"
          />
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4 leading-tight">
            DJALATIGA Food n’Beverage’s – Cozy, Affordable, and Flavorful
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Restoran nyaman dengan kopi enak, dessert lezat, dan menu halal di jantung Colomadu.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="https://gofood.co.id/solo/restaurant/djalatiga-food-n-beverages-moren-raya-d0503f5f-5027-485f-b33d-d65f4efe3944"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-bold flex items-center justify-center gap-2 transition-all transform hover:scale-105 shadow-lg"
            >
              Order Online (GoFood) <ChevronRight size={20} />
            </a>
            <a 
              href="#menu"
              className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-gray-100 text-gray-900 rounded-full font-bold flex items-center justify-center gap-2 transition-all transform hover:scale-105 shadow-lg"
            >
              <Coffee size={20} /> View Menu
            </a>
            <a 
              href="#location"
              className="w-full sm:w-auto px-8 py-4 bg-black/30 backdrop-blur-sm border border-white/30 hover:bg-black/40 text-white rounded-full font-bold flex items-center justify-center gap-2 transition-all transform hover:scale-105 shadow-lg"
            >
              <MapPin size={20} /> Get Directions
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/50 rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
