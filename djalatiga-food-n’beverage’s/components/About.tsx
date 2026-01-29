
import React from 'react';
import { Star, DollarSign, Utensils, Zap, Bike, ShoppingBag, Music, Coffee, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  const serviceOptions = [
    { name: 'Dine-in', icon: Utensils },
    { name: 'Drive-through', icon: Zap },
    { name: 'Contactless delivery', icon: Bike },
    { name: 'Takeaway', icon: ShoppingBag },
  ];

  const highlights = [
    { name: 'Kopi Enak', icon: Coffee },
    { name: 'Dessert Lezat', icon: Star },
    { name: 'Musik Live', icon: Music },
    { name: 'Pilihan Teh', icon: Utensils },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">Tentang Kami</h2>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill={i < 4.5 ? "currentColor" : "none"} />
                ))}
              </div>
              <span className="text-gray-600 font-medium">4.5 (578 reviews)</span>
            </div>
            
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              DJALATIGA Food n’Beverage’s adalah destinasi kuliner modern yang menggabungkan kenyamanan, rasa, dan harga yang terjangkau. Berlokasi strategis di Colomadu, kami menawarkan suasana yang tenang untuk bekerja (work from cafe) atau berkumpul bersama teman dan keluarga.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-green-50 text-green-600 rounded-lg">
                  <DollarSign size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Range Harga</p>
                  <p className="font-bold text-gray-900">Rp 1k – 25k</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-orange-50 text-orange-600 rounded-lg">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Jam Operasional</p>
                  <p className="font-bold text-gray-900">10:00 – 23:00</p>
                </div>
              </div>
            </div>

            <h3 className="text-xl font-bold mb-4">Service Options</h3>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {serviceOptions.map((opt) => (
                <div key={opt.name} className="flex items-center gap-2 text-gray-700">
                  <opt.icon size={18} className="text-orange-500" />
                  <span className="text-sm font-medium">{opt.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <img src="https://picsum.photos/seed/about1/400/500" alt="Cafe ambiance" className="rounded-2xl shadow-lg w-full h-64 object-cover" />
              <div className="bg-[#4b2c20] p-6 rounded-2xl text-white">
                <h4 className="font-serif text-xl font-bold mb-2">Atmosphere</h4>
                <p className="text-sm opacity-90 italic">"Nyaman, Santai, Tenang, Trendi"</p>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="bg-orange-600 p-6 rounded-2xl text-white">
                <h4 className="font-serif text-xl font-bold mb-4">Highlights</h4>
                <ul className="space-y-2">
                  {highlights.map((h) => (
                    <li key={h.name} className="flex items-center gap-2 text-sm">
                      <h.icon size={16} /> {h.name}
                    </li>
                  ))}
                </ul>
              </div>
              <img src="https://picsum.photos/seed/about2/400/400" alt="Food quality" className="rounded-2xl shadow-lg w-full h-48 object-cover" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
