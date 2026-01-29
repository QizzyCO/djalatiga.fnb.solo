
export interface MenuItem {
  id: string;
  name: string;
  price: string;
  category: string;
  description: string;
  labels: string[];
  image: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  thumbnail: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
}
