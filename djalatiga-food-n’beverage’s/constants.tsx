
import { MenuItem, GalleryImage, Article, Testimonial } from './types';

export const MENU_ITEMS: MenuItem[] = [
  { 
    id: '1', 
    name: 'Signature Djalatiga Coffee', 
    price: 'Rp 18.000', 
    category: 'Coffee', 
    description: 'Our house blend, smooth with a hint of caramel.', 
    labels: ['Organic'],
    image: 'https://imgs.search.brave.com/7rIbQd4ypJm5N3aJ_MYZfzPg9W25E3i6HBAq4cwNIi0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzEzLzg5/LzYzLzEzODk2Mzhi/ZWI3NGYzZjM5YTY5/OGFhZGExZWU3Yzdl/LmpwZw'
  },
  { 
    id: '2', 
    name: 'Espresso', 
    price: 'Rp 12.000', 
    category: 'Coffee', 
    description: 'Strong and bold double shot.', 
    labels: ['Organic'],
    image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?q=80&w=800&auto=format&fit=crop'
  },
  { 
    id: '3', 
    name: 'Premium Matcha Latte', 
    price: 'Rp 22.000', 
    category: 'Tea', 
    description: 'Pure ceremonial grade matcha with creamy milk.', 
    labels: ['Halal'],
    image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?q=80&w=800&auto=format&fit=crop'
  },
  { 
    id: '4', 
    name: 'Lemon Tea Ice', 
    price: 'Rp 10.000', 
    category: 'Tea', 
    description: 'Refreshing black tea with real lemon juice.', 
    labels: ['Halal'],
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=800&auto=format&fit=crop'
  },
  { 
    id: '5', 
    name: 'Classic Beef Burger', 
    price: 'Rp 25.000', 
    category: 'Fast Food', 
    description: 'Juicy patty with fresh veggies and special sauce.', 
    labels: ['Halal', 'Late-night meals'],
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop'
  },
  { 
    id: '6', 
    name: 'French Fries', 
    price: 'Rp 15.000', 
    category: 'Fast Food', 
    description: 'Crispy golden potato strips.', 
    labels: ['Vegan & Vegetarian Options'],
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=800&auto=format&fit=crop'
  },
  { 
    id: '7', 
    name: 'Chocolate Lava Cake', 
    price: 'Rp 20.000', 
    category: 'Dessert', 
    description: 'Warm cake with melting chocolate center.', 
    labels: ['Halal'],
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=800&auto=format&fit=crop'
  },
  { 
    id: '8', 
    name: 'Tiramisu Bowl', 
    price: 'Rp 18.000', 
    category: 'Dessert', 
    description: 'Italian classic served in a modern style.', 
    labels: ['Halal'],
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=800&auto=format&fit=crop'
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 'g1', src: 'https://picsum.photos/seed/food1/600/400', alt: 'Delicious Meal', category: 'Food' },
  { id: 'g2', src: 'https://picsum.photos/seed/drink1/600/400', alt: 'Signature Coffee', category: 'Drinks' },
  { id: 'g3', src: 'https://picsum.photos/seed/outdoor/600/400', alt: 'Outdoor Seating', category: 'Outdoor' },
  { id: 'g4', src: 'https://picsum.photos/seed/live/600/400', alt: 'Live Music Night', category: 'Atmosphere' },
  { id: 'g5', src: 'https://picsum.photos/seed/dessert/600/400', alt: 'Dessert Selection', category: 'Food' },
  { id: 'g6', src: 'https://picsum.photos/seed/cafe/600/400', alt: 'Cafe Interior', category: 'Atmosphere' },
];

export const ARTICLES: Article[] = [
  { id: 'a1', title: 'Kenapa DJALATIGA Jadi Favorit Mahasiswa', excerpt: 'Temukan rahasia di balik populernya tempat ini di kalangan anak muda Colomadu...', thumbnail: 'https://picsum.photos/seed/art1/400/300' },
  { id: 'a2', title: 'Rekomendasi Kopi & Dessert Terlaris', excerpt: 'Bingung mau pesan apa? Cek daftar menu paling sering dipesan oleh pelanggan kami...', thumbnail: 'https://picsum.photos/seed/art2/400/300' },
  { id: 'a3', title: 'Tempat Nongkrong Nyaman di Colomadu', excerpt: 'Cari suasana tenang buat nugas atau ngobrol santai? DJALATIGA solusinya...', thumbnail: 'https://picsum.photos/seed/art3/400/300' },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 't1', name: 'Ahmad S.', rating: 5, comment: 'Tempatnya cozy banget buat nugas. Kopinya enak dan harganya bener-bener ramah di kantong mahasiswa.' },
  { id: 't2', name: 'Siska Putri', rating: 4.5, comment: 'Dessert-nya juara! Tiramisu-nya lembut banget. Live music di malam minggu bikin betah lama-lama.' },
  { id: 't3', name: 'Budi Hartono', rating: 5, comment: 'Pelayanan ramah dan cepat. Drive-through sangat membantu kalau lagi buru-buru berangkat kerja.' },
];
