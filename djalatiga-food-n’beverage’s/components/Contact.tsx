
import React from 'react';
import { Phone, MessageSquare, Instagram, CreditCard, Wifi, UserCheck, Baby } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  const paymentMethods = ['Debit Card', 'NFC / Mobile Payment'];
  const facilities = [
    { name: 'Free Wi-Fi', icon: Wifi },
    { name: 'Toilet', icon: UserCheck },
    { name: 'Family Friendly', icon: Baby },
    { name: 'Kids Menu Available', icon: Baby },
  ];

  return (
    <section id="contact" className="py-20 bg-[#fdfcf0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[2rem] shadow-xl p-8 md:p-12 overflow-hidden relative">
          {/* Subtle background shape */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-50 rounded-full -mr-32 -mt-32"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
            <div>
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">Hubungi Kami Secara Langsung</h2>
              <p className="text-gray-600 mb-10">Punya pertanyaan atau ingin melakukan reservasi grup? Klik tombol di bawah ini untuk respon cepat.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a 
                  href="tel:081337678005" 
                  className="flex items-center justify-center gap-3 p-4 border-2 border-gray-100 rounded-2xl hover:border-orange-200 hover:bg-orange-50 transition-all group"
                >
                  <Phone className="text-orange-600 group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-gray-800">Call Now</span>
                </a>
                <a 
                  href="https://wa.me/6281337678005" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 p-4 border-2 border-gray-100 rounded-2xl hover:border-green-200 hover:bg-green-50 transition-all group"
                >
                  <MessageSquare className="text-green-600 group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-gray-800">WhatsApp</span>
                </a>
                <a 
                  href="https://www.instagram.com/djalatiga.fnb.solo" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 p-4 border-2 border-gray-100 rounded-2xl hover:border-purple-200 hover:bg-purple-50 transition-all group"
                >
                  <Instagram className="text-purple-600 group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-gray-800">Instagram</span>
                </a>
                <div className="flex items-center justify-center gap-3 p-4 bg-orange-600 rounded-2xl text-white">
                  <CreditCard />
                  <span className="font-bold">Reservation Accepted</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl">
              <h3 className="font-serif text-xl font-bold mb-6 text-gray-900">Payment & Facilities</h3>
              
              <div className="mb-8">
                <h4 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Metode Pembayaran</h4>
                <div className="flex flex-wrap gap-2">
                  {paymentMethods.map(p => (
                    <span key={p} className="px-4 py-2 bg-white rounded-lg text-sm font-medium border border-gray-200 shadow-sm">{p}</span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Fasilitas</h4>
                <div className="grid grid-cols-2 gap-4">
                  {facilities.map(f => (
                    <div key={f.name} className="flex items-center gap-2 text-gray-700">
                      <div className="p-1.5 bg-white rounded-md border border-gray-100 shadow-sm">
                        <f.icon size={16} className="text-orange-500" />
                      </div>
                      <span className="text-sm">{f.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
