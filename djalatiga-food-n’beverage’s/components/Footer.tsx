
import React from 'react';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#4b2c20] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center mb-6">
              <img 
                className="h-12 w-auto" 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOiA2BLoGFcPd9_rTR7-14wN_4PAYVpliNOA&s" 
                alt="DJALATIGA Logo" 
              />
              <span className="ml-3 font-serif font-bold text-2xl">DJALATIGA</span>
            </div>
            <p className="text-white/70 max-w-sm mb-6">
              Restoran nyaman dengan kopi enak, dessert lezat, dan menu halal. Tempat favorit mahasiswa dan keluarga di Colomadu.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-orange-600 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-orange-600 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-orange-600 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-orange-600 transition-colors"><Mail size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-white/70 text-sm">
              <li><a href="#home" className="hover:text-orange-500 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-orange-500 transition-colors">About Us</a></li>
              <li><a href="#menu" className="hover:text-orange-500 transition-colors">Menu Selection</a></li>
              <li><a href="#articles" className="hover:text-orange-500 transition-colors">Articles</a></li>
              <li><a href="#contact" className="hover:text-orange-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Our Location</h4>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Jl. Moren Raya, Bonangan, Baturan,<br />
              Kec. Colomadu, Kabupaten Karanganyar,<br />
              Jawa Tengah 57171
            </p>
            <p className="text-white/70 text-sm">
              <span className="font-bold text-white">Phone:</span> 0813-3767-8005<br />
              <span className="font-bold text-white">Email:</span> hello@djalatiga.com
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-white/50 text-xs">
          <p>© {new Date().getFullYear()} DJALATIGA Food n’Beverage’s. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
