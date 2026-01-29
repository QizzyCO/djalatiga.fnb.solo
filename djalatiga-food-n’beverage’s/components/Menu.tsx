
import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { ExternalLink, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Menu: React.FC = () => {
  const categories = ['All', 'Coffee', 'Tea', 'Fast Food', 'Dessert'];
  const [activeTab, setActiveTab] = useState('All');

  const filteredItems = activeTab === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeTab);

  return (
    <section id="menu" className="py-20 bg-[#fdfcf0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Our Special Menu</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Dari kopi pilihan hingga makanan penutup yang memanjakan lidah, temukan favorit Anda di DJALATIGA.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeTab === cat 
                ? 'bg-orange-600 text-white shadow-md' 
                : 'bg-white text-gray-600 hover:bg-orange-50 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col hover:shadow-xl transition-all group"
              >
                {/* Product Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-gray-900 text-[10px] font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                      <Tag size={10} className="text-orange-600" /> {item.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-gray-900 leading-tight group-hover:text-orange-600 transition-colors">{item.name}</h3>
                  </div>
                  <div className="mb-3">
                    <span className="text-orange-600 font-black text-lg">{item.price}</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-4 line-clamp-2 flex-1">{item.description}</p>
                  
                  <div className="mt-auto">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.labels.map((label) => (
                        <span key={label} className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 bg-gray-50 text-gray-400 border border-gray-100 rounded">
                          {label}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-green-600 font-bold uppercase tracking-widest">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                      Ready to Serve
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 text-center">
          <a 
            href="https://gofood.co.id/solo/restaurant/djalatiga-food-n-beverages-moren-raya-d0503f5f-5027-485f-b33d-d65f4efe3944"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-10 py-4 bg-[#4b2c20] hover:bg-[#321d15] text-white rounded-full font-bold transition-all transform hover:scale-105 shadow-xl"
          >
            Pesan Sekarang di GoFood <ExternalLink size={18} />
          </a>
          <p className="mt-4 text-sm text-gray-500 italic">"Pilihan menu selengkapnya dapat ditemukan pada aplikasi GoFood"</p>
        </div>
      </div>
    </section>
  );
};

export default Menu;
