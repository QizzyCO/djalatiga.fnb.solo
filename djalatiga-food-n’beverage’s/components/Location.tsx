
import React from 'react';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';

const Location: React.FC = () => {
  return (
    <section id="location" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8">Kunjungi Kami</h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-orange-100 text-orange-600 rounded-xl">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Alamat</h3>
                  <p className="text-gray-600">
                    Jl. Moren Raya, Bonangan, Baturan, Kec. Colomadu, Kabupaten Karanganyar, Jawa Tengah 57171
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Jam Buka</h3>
                  <p className="text-gray-600">Buka Setiap Hari</p>
                  <p className="font-bold text-gray-900">10:00 – 23:00</p>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">Open Now</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-green-100 text-green-600 rounded-xl">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Hubungi</h3>
                  <p className="text-gray-600">Reservasi & Tanya Menu</p>
                  <p className="font-bold text-gray-900">0813-3767-8005</p>
                </div>
              </div>

              <div className="pt-6">
                <a 
                  href="https://www.google.com/maps/dir//DJALATIGA+Food+n'Beverage's" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-bold transition-all shadow-lg"
                >
                  <Navigation size={20} /> Petunjuk Arah
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden shadow-2xl border-8 border-white min-h-[450px]"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1977.642851590369!2d110.7943005088702!3d-7.543789422132082!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a15ffb7a4ce11%3A0x6ac80bfde8ee7abe!2sDJALATIGA%20Food%20n&#39;Beverage&#39;s!5e0!3m2!1sid!2sid!4v1769678094145!5m2!1sid!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
              title="DJALATIGA Location"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Location;
