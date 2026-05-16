import React, { useState, useEffect } from 'react';
import { Moon, Sun, X, Phone, MessageSquare, Clock, MapPin, Building2, Package, ArrowRight, Mail, Filter, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { products, Product } from './data/products';

// --- Types ---
type Theme = 'light' | 'dark';

const WHATSAPP_NUMBER = "+573137362031";
const WHATSAPP_MESSAGE = "Hola, me interesa cotizar un montacargas. Vengo de la web.";

const heroImages = [
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=1200"
];

const TopBar = () => (
  <div className="bg-secondary text-gray-400 py-2 text-[10px] uppercase tracking-[0.2em] border-b border-white/5 hidden md:block relative z-10">
    <div className="section-container flex justify-between items-center">
      <div className="flex gap-6">
        <span className="flex items-center gap-2 hover:text-white cursor-default transition-colors">
          <MapPin size={12} className="text-primary" /> Providencia, Pereira, Rda
        </span>
        <span className="flex items-center gap-2 hover:text-white cursor-default transition-colors">
          <Clock size={12} className="text-primary" /> Lun - Vie: 8:00 - 18:00
        </span>
      </div>
      <div className="flex gap-4">
        <Mail size={12} className="hover:text-primary cursor-pointer transition-colors" />
      </div>
    </div>
  </div>
);

const Navbar = ({ theme, toggleTheme }: { theme: Theme, toggleTheme: () => void }) => (
  <nav className="sticky top-0 z-40 bg-white/80 dark:bg-[#0f0f0f]/80 backdrop-blur-md border-b border-gray-100 dark:border-white/5 py-4">
    <div className="section-container flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-xl">
          <Package className="text-secondary" size={28} strokeWidth={2.5} />
        </div>
        <div className="flex flex-col">
          <span className="font-black text-2xl leading-none tracking-tighter uppercase">Nacho</span>
          <span className="text-[10px] font-bold text-primary uppercase tracking-[0.3em] leading-none mt-1">Montacargas</span>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <div className="hidden lg:flex gap-8 text-xs font-bold uppercase tracking-widest items-center">
          <a href="#" className="hover:text-primary transition-colors border-b-2 border-primary pb-1">Inicio</a>
          <a href="#catalogo" className="hover:text-primary transition-colors pb-1">Equipos</a>
          <a href="#contacto" className="hover:text-primary transition-colors pb-1">Contacto</a>
          <a 
            href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\+/g, '')}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
            target="_blank" rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 flex items-center gap-2 transition-all scale-95 hover:scale-100 rounded-full"
          >
            <MessageSquare size={14} /> WhatsApp
          </a>
        </div>
        <button onClick={toggleTheme} className="p-2 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors rounded-full border border-gray-100 dark:border-white/10">
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
      </div>
    </div>
  </nav>
);

const ProductBanner = () => (
  <div className="bg-secondary/40 backdrop-blur-sm overflow-hidden py-12 border-y border-white/5 relative z-10">
    <div className="flex animate-marquee whitespace-nowrap">
      {[...products, ...products].map((p, i) => (
        <div key={i} className="inline-block px-8 group cursor-pointer">
          <div className="relative w-64 h-40 bg-zinc-900/50 border border-white/5 overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 rounded-2xl">
            <img src={p.image} alt={p.title} className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity" />
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-[10px] font-black uppercase text-primary truncate">{p.title}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ProductCard = ({ product, onOpen }: { product: Product, onOpen: (p: Product) => void }) => (
  <div className="product-card group cursor-pointer backdrop-blur-md bg-white/10 dark:bg-black/20" onClick={() => onOpen(product)}>
    <div className="relative aspect-square overflow-hidden bg-gray-50/50 dark:bg-zinc-900/50">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute top-0 left-0 bg-primary text-secondary text-[10px] font-black uppercase px-4 py-2">
        {product.category}
      </div>
    </div>
    <div className="p-8">
      <h3 className="text-xl mb-3 leading-tight">{product.title}</h3>
      <div className="w-12 h-1 bg-primary mb-6 transition-all duration-300 group-hover:w-full" />
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-8 line-clamp-2 uppercase tracking-wide leading-relaxed">
        {product.description}
      </p>
      <div className="flex items-center justify-between mt-auto">
        <span className="text-2xl font-black">{product.price}</span>
        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest group-hover:text-primary transition-colors">
          Detalles <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
  </div>
);

const ProductModal = ({ product, isOpen, onClose }: { product: Product | null, isOpen: boolean, onClose: () => void }) => {
  if (!product || !isOpen) return null;
  const wa = `https://wa.me/${WHATSAPP_NUMBER.replace(/\+/g, '')}?text=${encodeURIComponent(`Hola, me interesa cotizar el ${product.title}. Vengo de la web.`)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-secondary/95 backdrop-blur-sm" onClick={onClose} />
      <div className="bg-white dark:bg-[#161616] w-full max-w-5xl relative z-10 flex flex-col md:flex-row shadow-2xl overflow-y-auto max-h-[90vh] rounded-[2rem]">
        <button onClick={onClose} className="absolute top-6 right-6 z-20 text-secondary dark:text-white p-3 bg-primary rounded-full hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">
          <X size={24} />
        </button>
        <div className="md:w-1/2 bg-gray-100 dark:bg-zinc-900">
          <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
        </div>
        <div className="md:w-1/2 p-8 md:p-16">
          <span className="text-primary font-bold text-xs tracking-[0.3em] uppercase mb-4 block underline underline-offset-8 decoration-2">{product.category}</span>
          <h2 className="text-4xl mb-8">{product.title}</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-12 text-sm uppercase tracking-widest leading-loose">{product.description}</p>
          
          <div className="grid grid-cols-1 gap-6 mb-12">
            {product.specs.map((spec, i) => (
              <div key={i} className="flex items-center gap-4 border-b border-gray-100 dark:border-white/5 pb-4">
                <div className="w-2 h-2 bg-primary" />
                <span className="text-xs font-bold uppercase tracking-widest">{spec}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-4xl font-black mb-4">{product.price}</span>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-premium">
              <Phone size={18} /> Cotizar Ahora
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [theme, setTheme] = useState<Theme>('dark');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [currentHeroImage, setCurrentHeroImage] = useState(0);

  const nextHero = () => setCurrentHeroImage((prev) => (prev + 1) % heroImages.length);
  const prevHero = () => setCurrentHeroImage((prev) => (prev - 1 + heroImages.length) % heroImages.length);

  useEffect(() => {
    const timer = setInterval(nextHero, 3000); 
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <div className="min-h-screen flex flex-col selection:bg-primary selection:text-secondary relative bg-white dark:bg-secondary">
      {/* GLOBAL BACKGROUND SLIDER */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {heroImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentHeroImage ? 'opacity-40 dark:opacity-50 scale-100' : 'opacity-0 scale-110'
            }`}
          >
            <img src={img} alt="Background" className="w-full h-full object-cover grayscale-0" />
          </div>
        ))}
        {/* Capa de contraste para legibilidad */}
        <div className="absolute inset-0 bg-white/60 dark:bg-secondary/80 backdrop-blur-[2px]" />
      </div>

      <TopBar />
      <Navbar theme={theme} toggleTheme={() => setTheme(t => t === 'light' ? 'dark' : 'light')} />

      <main className="flex-grow relative z-10">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden py-24 md:py-48 min-h-[80vh] flex items-center">
          <div className="section-container relative z-10 grid md:grid-cols-2 items-center gap-16 w-full">
            <div className="text-left">
              <span className="text-primary font-black text-xs uppercase tracking-[0.5em] mb-6 block">Especialistas en Elevación</span>
              <h1 className="text-4xl md:text-7xl text-white dark:text-white mb-8 leading-[0.85] mix-blend-difference">Potencia <br/> <span className="text-primary">Industrial</span> <br/> a su Alcance</h1>
              <p className="text-gray-600 dark:text-gray-300 uppercase tracking-[0.2em] text-[10px] md:text-xs leading-loose mb-12 max-w-md font-bold">
                Soluciones integrales de logística para el eje cafetero. Venta y alquiler de montacargas de alta gama con respaldo técnico garantizado.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <a href="#catalogo" className="btn-premium px-12">Ver Equipos</a>
                <a href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\+/g, '')}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`} target="_blank" rel="noopener noreferrer" className="border-2 border-secondary/20 dark:border-white/20 text-secondary dark:text-white hover:bg-secondary dark:hover:bg-white hover:text-white dark:hover:text-black font-black py-4 px-10 uppercase text-xs tracking-[0.3em] transition-all text-center rounded-full backdrop-blur-sm">Contacto Directo</a>
              </div>
            </div>
            <div className="hidden md:block relative group">
              <div className="absolute inset-0 bg-primary blur-[150px] opacity-20" />
              <div className="relative z-10 w-full aspect-[4/3] overflow-hidden border border-white/10 rounded-[3rem] shadow-2xl">
                {heroImages.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt="Hero"
                    className={`absolute inset-0 w-full h-full object-cover grayscale transition-all duration-700 ${
                      index === currentHeroImage ? 'opacity-100 scale-100' : 'opacity-0 scale-125'
                    }`}
                  />
                ))}
                
                {/* Manual Navigation Controls */}
                <div className="absolute inset-0 flex items-center justify-between px-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={(e) => { e.stopPropagation(); prevHero(); }}
                    className="p-4 bg-black/50 hover:bg-primary hover:text-secondary text-white rounded-full backdrop-blur-md transition-all pointer-events-auto"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); nextHero(); }}
                    className="p-4 bg-black/50 hover:bg-primary hover:text-secondary text-white rounded-full backdrop-blur-md transition-all pointer-events-auto"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SLIDING BANNER */}
        <ProductBanner />

        {/* CATALOGUE SECTION */}
        <section id="catalogo" className="py-32 relative z-10">
          <div className="section-container">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
              <div className="max-w-xl text-secondary dark:text-white">
                <h2 className="text-4xl md:text-6xl mb-6">Equipos Disponibles</h2>
                <p className="text-gray-600 dark:text-gray-400 text-xs uppercase tracking-[0.3em] leading-loose font-bold">
                  Selección rigurosa de las mejores marcas del mercado para garantizar eficiencia en su operación.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map(p => <ProductCard key={p.id} product={p} onOpen={setSelectedProduct} />)}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer id="contacto" className="bg-secondary/90 dark:bg-[#080808]/95 text-white pt-32 pb-12 border-t border-white/5 relative z-10 backdrop-blur-md">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-24">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-xl">
                  <Package className="text-secondary" size={24} strokeWidth={2.5} />
                </div>
                <span className="font-black text-xl uppercase tracking-tighter">Nacho</span>
              </div>
              <p className="text-gray-400 text-[10px] uppercase tracking-[0.2em] leading-loose">
                Líderes en soluciones de elevación industrial en Pereira y el Eje Cafetero. NIT: 123456789-0
              </p>
            </div>
            
            <div>
              <h4 className="text-primary text-xs tracking-[0.3em] mb-8">Contacto</h4>
              <ul className="space-y-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                <li className="flex items-start gap-4 hover:text-white transition-colors"><MapPin size={16} className="text-primary shrink-0" /> Providencia, Pereira</li>
                <li className="flex items-center gap-4 hover:text-white transition-colors"><Phone size={16} className="text-primary shrink-0" /> +57 313 736 2031</li>
                <li className="flex items-center gap-4 hover:text-white transition-colors"><Mail size={16} className="text-primary shrink-0" /> ventas@montacargasnacho.com</li>
              </ul>
            </div>

            <div>
              <h4 className="text-primary text-xs tracking-[0.3em] mb-8">Horario</h4>
              <div className="flex items-center gap-4 text-gray-400">
                <Clock size={16} className="text-primary" />
                <div className="text-[10px] font-bold uppercase tracking-widest">
                  <p className="text-white mb-1">Lunes a Viernes</p>
                  <p>8:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between gap-6">
            <p className="text-[9px] text-gray-500 uppercase tracking-[0.3em]">© {new Date().getFullYear()} Montacargas Nacho SAS. All Rights Reserved.</p>
          </div>
        </div>
      </footer>

      <ProductModal product={selectedProduct} isOpen={!!selectedProduct} onClose={() => setSelectedProduct(null)} />
      
      <a 
        href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\+/g, '')}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
        target="_blank" rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 p-5 bg-green-500 text-white rounded-full shadow-2xl hover:bg-black transition-all flex items-center justify-center hover:scale-110 active:scale-95"
      >
        <MessageSquare size={32} />
      </a>
    </div>
  );
}
