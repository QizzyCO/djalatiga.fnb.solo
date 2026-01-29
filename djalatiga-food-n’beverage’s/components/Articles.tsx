
import React from 'react';
import { ARTICLES } from '../constants';
import { motion } from 'framer-motion';

const Articles: React.FC = () => {
  return (
    <section id="articles" className="py-20 bg-[#f8f7f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Latest Articles</h2>
            <p className="text-gray-600">Berita dan tips terbaru dari DJALATIGA.</p>
          </div>
          <button className="hidden md:block px-6 py-2 border-2 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white rounded-full font-bold transition-all">
            Lihat Semua
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ARTICLES.map((article, index) => (
            <motion.article 
              key={article.id}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="h-56 overflow-hidden">
                <img src={article.thumbnail} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <span className="text-xs font-bold text-orange-600 uppercase tracking-widest mb-3 block">Life at Djalatiga</span>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">{article.title}</h3>
                <p className="text-gray-600 text-sm mb-6 line-clamp-2">{article.excerpt}</p>
                <button className="text-sm font-bold text-gray-900 border-b-2 border-orange-500 pb-1 hover:text-orange-600 transition-colors">
                  Baca Selengkapnya
                </button>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="mt-10 md:hidden text-center">
          <button className="px-8 py-3 border-2 border-orange-600 text-orange-600 font-bold rounded-full">
            Lihat Semua Artikel
          </button>
        </div>
      </div>
    </section>
  );
};

export default Articles;
