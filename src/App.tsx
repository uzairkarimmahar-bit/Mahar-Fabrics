import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, Sun, Moon, Heart, User, ChevronRight, Phone, MessageSquare, Instagram, Facebook, Twitter, MapPin, Mail, Send, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, CATEGORIES, Product } from './data/products';

// --- Types ---
interface CartItem extends Product {
  quantity: number;
}

// --- Components ---

const Navbar = ({ 
  cartCount, 
  onCartClick, 
  isDarkMode, 
  toggleDarkMode 
}: { 
  cartCount: number; 
  onCartClick: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Collection', href: '#collection' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/90 dark:bg-luxury-black/90 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Mobile Menu Trigger */}
        <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(true)}>
          <Menu className="w-6 h-6" />
        </button>

        {/* Logo */}
        <div className="flex-1 md:flex-none text-center md:text-left">
          <a href="#" className="font-serif text-2xl md:text-3xl font-bold tracking-tighter">
            MAHAR<span className="text-gold"> FABRICS</span>
          </a>
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href} className="text-sm uppercase tracking-widest font-medium hover:text-gold transition-colors">
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:text-gold transition-colors" onClick={toggleDarkMode}>
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button className="p-2 hover:text-gold transition-colors hidden sm:block">
            <Search className="w-5 h-5" />
          </button>
          <button className="p-2 hover:text-gold transition-colors relative" onClick={onCartClick}>
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-gold text-luxury-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-80 bg-white dark:bg-luxury-black z-[70] p-8"
            >
              <div className="flex items-center justify-between mb-12">
                <span className="font-serif text-2xl font-bold">MAHAR</span>
                <button onClick={() => setIsMobileMenuOpen(false)}><X className="w-6 h-6" /></button>
              </div>
              <ul className="space-y-6">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href} 
                      className="text-lg uppercase tracking-widest block py-2 border-b border-gray-100 dark:border-gray-800"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with parallax-like effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1598559069352-3d8437b0d42c?auto=format&fit=crop&q=80&w=1920" 
          alt="Mahar Fabrics Hero"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block uppercase tracking-[0.5em] text-sm mb-6 text-gold drop-shadow-lg"
        >
          Exclusive Heritage Collection
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-serif text-5xl md:text-8xl mb-8 leading-tight drop-shadow-xl"
        >
          Mahar Fabrics – Premium Eastern Wear
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow-md"
        >
          Discover elegant shalwar kameez, kurtas, waistcoats, and unstitched suits crafted with style and tradition.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#collection" className="w-full sm:w-auto bg-gold text-luxury-black font-bold px-10 py-5 rounded-none uppercase tracking-widest hover:bg-white transition-all duration-300 shadow-xl">
            Shop Now
          </a>
          <a href="#about" className="w-full sm:w-auto border-2 border-white/30 backdrop-blur-sm text-white font-bold px-10 py-5 rounded-none uppercase tracking-widest hover:bg-white hover:text-luxury-black transition-all duration-300 shadow-xl">
            View Collection
          </a>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="w-[1px] h-12 bg-white/50 relative">
          <div className="absolute top-0 left-0 w-full bg-gold transition-all duration-1000 animate-pulse h-6" />
        </div>
      </motion.div>
    </section>
  );
};

const FeaturedCategories = () => {
  const cats = [
    { name: 'Kurta Collection', img: 'https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?auto=format&fit=crop&q=80&w=800', link: '#collection' },
    { name: 'Shalwar Kameez', img: 'https://images.unsplash.com/photo-1598559069352-3d8437b0d42c?auto=format&fit=crop&q=80&w=800', link: '#collection' },
    { name: 'Waistcoats', img: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=800', link: '#collection' },
    { name: 'Unstitched Suits', img: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&q=80&w=800', link: '#collection' },
  ];

  return (
    <section className="py-24 bg-white dark:bg-luxury-black">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl mb-4 tracking-tight">Curation of Elegance</h2>
          <div className="w-20 h-1 bg-gold mx-auto" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cats.map((cat, idx) => (
            <motion.div 
              key={cat.name}
              whileHover={{ y: -10 }}
              className="relative group h-[500px] overflow-hidden cursor-pointer"
            >
              <img 
                src={cat.img} 
                alt={cat.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
              <div className="absolute bottom-10 left-10 right-10">
                <h3 className="text-white font-serif text-2xl mb-4">{cat.name}</h3>
                <div className="h-0.5 w-0 bg-gold group-hover:w-full transition-all duration-500" />
                <span className="text-white/70 text-xs uppercase tracking-widest mt-4 inline-block opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  Explore Collection
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductSection = ({ onAddToCart }: { onAddToCart: (p: Product) => void }) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts = activeCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory || (activeCategory === 'new-arrivals' && p.isNew));

  return (
    <section id="collection" className="py-24 bg-beige/30 dark:bg-zinc-900/40">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-md">
            <h2 className="font-serif text-4xl mb-4">Our Showcase</h2>
            <p className="text-gray-500 dark:text-gray-400">Handcrafted pieces that redefine traditional luxury for the modern gentlemen.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            {CATEGORIES.map(cat => (
              <button 
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-2 text-xs uppercase tracking-widest font-bold transition-all border-b-2 ${
                  activeCategory === cat.id ? 'border-gold text-gold' : 'border-transparent text-gray-400 hover:text-luxury-black dark:hover:text-white'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={product.id}
                className="group bg-white dark:bg-luxury-black shadow-sm overflow-hidden border border-gray-100 dark:border-gray-800"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  {product.isNew && (
                    <span className="absolute top-4 left-4 bg-gold text-luxury-black text-[10px] font-bold uppercase tracking-widest px-3 py-1">
                      New
                    </span>
                  )}
                  <button className="absolute top-4 right-4 p-2 bg-white/80 dark:bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-500">
                    <Heart className="w-4 h-4" />
                  </button>
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-white/80 dark:bg-black/50 backdrop-blur-sm transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button 
                      onClick={() => onAddToCart(product)}
                      className="w-full bg-gold text-luxury-black font-bold py-3 uppercase text-xs tracking-widest hover:bg-luxury-black hover:text-gold dark:hover:bg-white transition-colors"
                    >
                      Quick Add
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-medium text-lg mb-2">{product.name}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xl">Rs. {product.price.toLocaleString()}</span>
                    <button className="text-gold text-xs uppercase tracking-widest font-bold flex items-center gap-1 group/btn">
                      Buy Now <ChevronRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const BrandStory = () => {
  const benefits = [
    { title: 'Premium Fabric', desc: 'Sourced from the finest mills worldwide.', icon: '✨' },
    { title: 'Artisanal Craft', desc: 'Hand-stitched precision in every detail.', icon: '🪡' },
    { title: 'Timeless Style', desc: 'Tradition meets modern sophistication.', icon: '🏛️' },
    { title: 'Fast Delivery', desc: 'Luxury at your doorstep within days.', icon: '🚚' },
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-luxury-black">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 border-l-4 border-t-4 border-gold opacity-30" />
            <img 
              src="https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&q=80&w=1200" 
              className="w-full aspect-[4/5] object-cover rounded-none relative z-10 shadow-2xl" 
              alt="Brand Story"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -right-10 z-20 bg-gold p-8 max-w-xs hidden md:block">
              <span className="text-luxury-black font-serif text-3xl">Est. 1998</span>
              <p className="text-luxury-black/70 text-sm mt-2">Legacy of excellence in Pakistani fashion.</p>
            </div>
          </div>
          <div>
            <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-6 block">Our Heritage</span>
            <h2 className="font-serif text-5xl mb-8 leading-tight">Crafting Tradition Into Modern Luxury</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-10">
              Mahar Fabrics is a premium eastern wear fashion brand offering high-quality traditional clothing for modern men who value style, comfort, and culture. We believe every stitch tells a story of heritage and every fabric selection is a testament to our commitment to excellence.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {benefits.map(b => (
                <div key={b.title} className="flex gap-4">
                  <span className="text-3xl">{b.icon}</span>
                  <div>
                    <h4 className="font-bold mb-1">{b.title}</h4>
                    <p className="text-sm text-gray-500">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: 'Ahmed Khan', role: 'Businessman', content: 'The quality of the fabric is unmatched. I wore the black kurta for my cousin\'s wedding and received so many compliments.', rating: 5 },
    { name: 'Sameer Jaleel', role: 'Architect', content: 'Finally a brand that understands modern traditional wear. The waistcoat fit is perfect.', rating: 5 },
    { name: 'Bilal Malik', role: 'Groom', content: 'Got my wedding sherwani and unstitched suits from here. Mahar Fabrics is now my go-to brand.', rating: 4 },
  ];

  return (
    <section className="py-24 bg-beige/30 dark:bg-zinc-900/40">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl mb-4">Client Chronicles</h2>
          <p className="text-gray-500">Voices of Mahar Fabrics aficionados.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, i) => (
            <motion.div 
              whileHover={{ y: -5 }}
              key={i} 
              className="p-10 bg-white dark:bg-luxury-black shadow-sm border border-gray-100 dark:border-gray-800"
            >
              <div className="flex mb-6">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < rev.rating ? 'text-gold' : 'text-gray-300'}>★</span>
                ))}
              </div>
              <p className="italic text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">"{rev.content}"</p>
              <div>
                <h4 className="font-bold">{rev.name}</h4>
                <p className="text-xs text-gold uppercase tracking-widest">{rev.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white dark:bg-luxury-black">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="font-serif text-4xl mb-8">Visit Our Atelier</h2>
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full border border-gold flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-bold mb-1 uppercase text-xs tracking-widest">Address</h4>
                  <p className="text-gray-500">Shop No 1, Lane 3, Zamzama DHA, Karachi</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full border border-gold flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-bold mb-1 uppercase text-xs tracking-widest">Call Us</h4>
                  <p className="text-gray-500">0300 2709928</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full border border-gold flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-bold mb-1 uppercase text-xs tracking-widest">Email</h4>
                  <p className="text-gray-500">uzairkarimmahar@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest">Direct Contact</h4>
              <div className="flex gap-4">
                <a href="tel:03002709928" className="flex items-center gap-2 bg-gold text-luxury-black px-6 py-3 font-bold text-xs uppercase tracking-widest hover:bg-luxury-black hover:text-gold transition-colors">
                  <Phone className="w-4 h-4" /> Call Now
                </a>
                <a href="https://wa.me/03002709928" className="flex items-center gap-2 border border-luxury-black dark:border-white px-6 py-3 font-bold text-xs uppercase tracking-widest hover:bg-gold hover:border-gold transition-colors">
                  <MessageSquare className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-zinc-900/50 p-10">
            <h3 className="font-serif text-2xl mb-8">Send Us a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full bg-white dark:bg-luxury-black border border-gray-200 dark:border-gray-800 p-4 text-sm outline-none focus:border-gold transition-colors" 
                />
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="w-full bg-white dark:bg-luxury-black border border-gray-200 dark:border-gray-800 p-4 text-sm outline-none focus:border-gold transition-colors" 
                />
              </div>
              <input 
                type="text" 
                placeholder="Subject" 
                className="w-full bg-white dark:bg-luxury-black border border-gray-200 dark:border-gray-800 p-4 text-sm outline-none focus:border-gold transition-colors" 
              />
              <textarea 
                rows={5} 
                placeholder="Message" 
                className="w-full bg-white dark:bg-luxury-black border border-gray-200 dark:border-gray-800 p-4 text-sm outline-none focus:border-gold transition-colors resize-none"
              ></textarea>
              <button className="w-full bg-luxury-black text-white dark:bg-gold dark:text-luxury-black font-bold py-4 uppercase text-xs tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-gold hover:text-luxury-black transition-all">
                Send Message <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-luxury-black text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <h2 className="font-serif text-2xl font-bold mb-6">MAHAR<span className="text-gold"> FABRICS</span></h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              The premier destination for luxury Eastern wear. Since 1998, we have been tailoring excellence and preserving tradition.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:border-gold transition-all"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:border-gold transition-all"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:border-gold transition-all"><Twitter className="w-4 h-4" /></a>
            </div>
          </div>
          <div>
            <h4 className="font-bold uppercase text-xs tracking-widest mb-8 text-gold">Shop</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Kurta Collection</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shalwar Kameez</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Waistcoats</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Unstitched Suits</a></li>
              <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase text-xs tracking-widest mb-8 text-gold">Support</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Store Locator</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase text-xs tracking-widest mb-8 text-gold">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-6">Join our style circle and get updates on new arrivals.</p>
            <div className="flex">
              <input type="text" placeholder="Email Address" className="bg-white/5 border border-white/10 p-3 text-xs flex-1 outline-none focus:border-gold" />
              <button className="bg-gold text-luxury-black p-3 hover:bg-white transition-colors group">
                <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-gray-500 uppercase tracking-widest">
          <p>© 2024 Mahar Fabrics. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-gold">Privacy Policy</a>
            <a href="#" className="hover:text-gold">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const CartSidebar = ({ 
  isOpen, 
  onClose, 
  cartItems, 
  onUpdateQty, 
  onRemove 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  cartItems: CartItem[]; 
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}) => {
  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[400px] bg-white dark:bg-luxury-black z-[110] flex flex-col"
          >
            <div className="p-8 flex items-center justify-between border-b border-gray-100 dark:border-gray-800">
              <h3 className="font-serif text-2xl">Your Bag</h3>
              <button onClick={onClose}><X className="w-6 h-6" /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-8">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <ShoppingBag className="w-16 h-16 text-gray-200 mb-6" />
                  <p className="text-gray-500 uppercase tracking-widest text-xs">Your bag is empty</p>
                  <button onClick={onClose} className="mt-6 text-gold font-bold uppercase tracking-widest text-xs">Continue Shopping</button>
                </div>
              ) : (
                <div className="space-y-8">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <img src={item.image} className="w-20 h-24 object-cover" />
                      <div className="flex-1">
                        <div className="flex justify-between mb-1">
                          <h4 className="font-bold text-sm">{item.name}</h4>
                          <button onClick={() => onRemove(item.id)}><X className="w-4 h-4 text-gray-400 hover:text-red-500" /></button>
                        </div>
                        <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-4">{item.category}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border border-gray-100 dark:border-gray-800">
                            <button onClick={() => onUpdateQty(item.id, -1)} className="px-2 py-1 text-xs hover:bg-gray-50 dark:hover:bg-zinc-800">-</button>
                            <span className="px-3 py-1 text-xs">{item.quantity}</span>
                            <button onClick={() => onUpdateQty(item.id, 1)} className="px-2 py-1 text-xs hover:bg-gray-50 dark:hover:bg-zinc-800">+</button>
                          </div>
                          <span className="font-bold text-sm">Rs. {(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-8 border-t border-gray-100 dark:border-gray-800">
              <div className="flex justify-between mb-6">
                <span className="uppercase tracking-widest text-xs text-gray-500">Subtotal</span>
                <span className="font-bold text-xl">Rs. {total.toLocaleString()}</span>
              </div>
              <button className="w-full bg-luxury-black text-white dark:bg-gold dark:text-luxury-black py-5 uppercase font-bold text-xs tracking-widest hover:invert transition-all">
                Checkout
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const AnnouncementBar = () => (
  <div className="bg-gold text-luxury-black py-2 px-4 text-center overflow-hidden">
    <div className="animate-marquee whitespace-nowrap inline-block text-[10px] font-bold uppercase tracking-[0.3em]">
      Free Nationwide Delivery on Orders Above Rs. 5,000 — Eid Collection Now Live — Limited Stock Available 
    </div>
  </div>
);

const InstagramGallery = () => {
  const posts = [
    'https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1598559069352-3d8437b0d42c?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1589310243389-96a5483213a8?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1621071463718-2cfa03046777?auto=format&fit=crop&q=80&w=400',
  ];

  return (
    <section className="py-24 bg-white dark:bg-luxury-black">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <Instagram className="w-8 h-8 mx-auto mb-4 text-gold" />
          <h2 className="font-serif text-4xl mb-4">Mahar on Instagram</h2>
          <p className="text-gray-500">Join our community @maharfabrics</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {posts.map((url, i) => (
            <div key={i} className="relative group aspect-square overflow-hidden">
              <img src={url} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <Instagram className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Main App ---

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen selection:bg-gold selection:text-white">
      <AnnouncementBar />
      <Navbar 
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)}
        isDarkMode={isDarkMode}
        toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
      />

      <main>
        <Hero />
        <FeaturedCategories />
        <ProductSection onAddToCart={addToCart} />
        
        {/* Sale Banner */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto bg-luxury-black text-white p-12 md:p-24 relative overflow-hidden text-center md:text-left">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold opacity-10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <div className="relative z-10">
              <span className="text-gold font-bold uppercase tracking-widest text-sm mb-6 block">Limited Time Offer</span>
              <h2 className="font-serif text-4xl md:text-6xl mb-8 leading-tight">Seasonal Clearance<br />Up to 40% Off</h2>
              <a href="#collection" className="inline-block bg-gold text-luxury-black px-12 py-5 font-bold uppercase tracking-widest text-sm hover:bg-white transition-all">
                Shop the Sale
              </a>
            </div>
          </div>
        </section>

        <BrandStory />
        <InstagramGallery />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      <CartSidebar 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQty={updateCartQty}
        onRemove={removeFromCart}
      />

      {/* Floating WhatsApp Action */}
      <a 
        href="https://wa.me/03002709928" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-40 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 flex items-center gap-2 group"
      >
        <MessageSquare className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 font-bold uppercase text-xs tracking-widest px-0 group-hover:px-2">
          Chat with us
        </span>
      </a>
    </div>
  );
}
