export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  isNew?: boolean;
}

export const CATEGORIES = [
  { id: 'all', name: 'All' },
  { id: 'kurta', name: 'Kurta Collection' },
  { id: 'shalwar-kameez', name: 'Shalwar Kameez' },
  { id: 'waistcoat', name: 'Waistcoats' },
  { id: 'unstitched', name: 'Unstitched Suits' },
  { id: 'new-arrivals', name: 'New Arrivals' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Black Premium Kurta',
    category: 'kurta',
    price: 4999,
    description: 'Elegant black kurta with subtle embroidery on the neck and cuffs.',
    image: 'https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?auto=format&fit=crop&q=80&w=800',
    isNew: true,
  },
  {
    id: '2',
    name: 'Classic White Shalwar Kameez',
    category: 'shalwar-kameez',
    price: 6500,
    description: 'Pure cotton white shalwar kameez, perfect for formal occasions.',
    image: 'https://images.unsplash.com/photo-1598559069352-3d8437b0d42c?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '3',
    name: 'Navy Blue Waistcoat',
    category: 'waistcoat',
    price: 3999,
    description: 'Tailored navy blue waistcoat with premium lining and metallic buttons.',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '4',
    name: 'Luxury Unstitched Suit',
    category: 'unstitched',
    price: 7999,
    description: 'Fine Egyptian cotton fabric in a charcoal grey shade.',
    image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '5',
    name: 'Embroidered Kurta Set',
    category: 'kurta',
    price: 5499,
    description: 'Festive kurta set with intricate hand embroidery.',
    image: 'https://images.unsplash.com/photo-1589310243389-96a5483213a8?auto=format&fit=crop&q=80&w=800',
    isNew: true,
  },
  {
    id: '6',
    name: 'Mocha Brown Waistcoat',
    category: 'waistcoat',
    price: 4200,
    description: 'Versatile brown waistcoat for a modern traditional look.',
    image: 'https://images.unsplash.com/photo-1621071463718-2cfa03046777?auto=format&fit=crop&q=80&w=800',
  },
];
