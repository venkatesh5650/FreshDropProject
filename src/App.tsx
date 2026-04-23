import { useState } from 'react';
import { Search, ShoppingCart, User, Menu, Plus, VolumeX, Volume2 } from 'lucide-react';
import { motion } from 'framer-motion';

const CATEGORIES = ["All", "Vegetables", "Fruits", "Dairy", "Bakery"];

const PRODUCTS = [
  { id: 1, name: "A2 Desi Cow Milk", price: "₹80 / 500ml", category: "Dairy", placeholderSrc: "🥛" },
  { id: 2, name: "Organic Spinach", price: "₹40 / bunch", category: "Vegetables", placeholderSrc: "🥬" },
  { id: 3, name: "Greek Yogurt", price: "₹120 / tub", category: "Dairy", placeholderSrc: "🥣" },
  { id: 4, name: "Vine-Ripened Tomatoes", price: "₹60 / kg", category: "Vegetables", placeholderSrc: "🍅" },
  { id: 5, name: "Hass Avocado", price: "₹150 / piece", category: "Fruits", placeholderSrc: "🥑" },
  { id: 6, name: "Whole Wheat Bread", price: "₹50 / loaf", category: "Bakery", placeholderSrc: "🍞" },
];

const StickyHeader = () => {
  return (
    <header className="sticky top-0 z-50 bg-background-gray/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-forest-green hover:text-accent-lime transition-colors">
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex-shrink-0 flex items-center">
              <h1 className="text-2xl font-bold tracking-tight text-forest-green">
                Fresh<span className="text-accent-lime">Drop</span>
              </h1>
            </div>
          </div>

          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-full leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-accent-lime focus:border-accent-lime sm:text-sm transition-all shadow-sm"
                placeholder="Search for groceries, dairy & more..."
                readOnly
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
             <button className="text-forest-green hover:text-accent-lime transition-colors">
               <User className="w-6 h-6" />
             </button>
             <button className="text-forest-green hover:text-accent-lime transition-colors relative">
               <ShoppingCart className="w-6 h-6" />
               <span className="absolute -top-2 -right-2 bg-accent-lime text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                 2
               </span>
             </button>
          </div>
        </div>
      </div>
    </header>
  );
};

const HeroSection = () => {
  const [isMuted, setIsMuted] = useState(true);

  return (
    <section className="relative h-[80vh] md:h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Video Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <video 
          autoPlay 
          muted={isMuted} 
          loop 
          playsInline 
          className="w-full h-full object-cover scale-105"
        >
          <source 
            src="/assets/videos/farm-narrative.mp4" 
            type="video/mp4" 
          />
        </video>
      </div>

      <button 
        onClick={() => setIsMuted(!isMuted)} 
        className="absolute top-24 right-6 md:top-28 lg:right-12 z-30 p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-colors shadow-lg"
      >
        {isMuted ? <VolumeX className="w-5 h-5 md:w-6 md:h-6" /> : <Volume2 className="w-5 h-5 md:w-6 md:h-6" />}
      </button>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center pointer-events-none *:pointer-events-auto">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 md:p-16 rounded-[2rem] md:rounded-[4rem] shadow-2xl max-w-4xl mx-auto"
        >
           <motion.div
             initial={{ scale: 0.8, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             transition={{ delay: 0.3 }}
             className="inline-flex items-center gap-2 bg-accent-lime/90 text-forest-green px-4 py-1.5 rounded-full font-bold text-xs md:text-sm uppercase tracking-widest mb-6 shadow-lg"
           >
             <span className="relative flex h-2 w-2">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-forest-green opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-forest-green"></span>
             </span>
             100% Traceable to the Farm
           </motion.div>

           <h2 className="text-4xl md:text-7xl font-extrabold text-white tracking-tight leading-tight mb-6">
             Pure <span className="text-accent-lime">Organic</span>,<br />
             Straight from the Soil
           </h2>
           
           <p className="text-lg md:text-2xl text-gray-100 font-medium mb-10 max-w-2xl mx-auto leading-relaxed">
             Watch your harvest grow. Our farmers pick today, we deliver in 30 mins. Experience real freshness.
           </p>

           <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto bg-accent-lime hover:bg-green-400 text-forest-green px-10 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-xl">
                Browse Harvest
              </button>
              <button className="w-full sm:w-auto bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/40 px-10 py-4 rounded-full font-bold text-lg transition-all">
                The Journey Video
              </button>
           </div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
        >
          <span className="text-xs font-bold tracking-widest uppercase">Scroll to Shop</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent"></div>
        </motion.div>
      </div>
    </section>
  );
};

const StoreSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      {/* Category Pills */}
      <div className="mb-10">
        <h3 className="text-2xl font-bold text-forest-green mb-6">Shop by Category</h3>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap px-6 py-2.5 rounded-full font-medium transition-all shadow-sm
                ${activeCategory === category 
                  ? 'bg-forest-green text-white shadow-md transform scale-105' 
                  : 'bg-white text-gray-600 hover:bg-gray-50 hover:text-forest-green border border-gray-100'
                }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        layout
      >
        {filteredProducts.map((product, idx) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col"
          >
            {/* Image Area */}
            <div className="aspect-square bg-gray-50 flex items-center justify-center relative overflow-hidden group-hover:bg-gray-100 transition-colors">
               <span className="text-7xl group-hover:scale-110 transition-transform duration-500">
                 {product.placeholderSrc}
               </span>
            </div>
            
            {/* Product Info */}
            <div className="p-5 flex-1 flex flex-col">
              <p className="text-xs font-semibold text-accent-lime uppercase tracking-wider mb-1">
                {product.category}
              </p>
              <h4 className="text-lg font-bold text-forest-green mb-2">{product.name}</h4>
              
              <div className="mt-auto flex items-center justify-between">
                <span className="text-gray-900 font-semibold">{product.price}</span>
                <button className="bg-[#E8F5E9] hover:bg-accent-lime text-forest-green p-2 rounded-full transition-colors">
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

const SubscriptionTeaser = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="bg-accent-lime rounded-3xl md:rounded-[2.5rem] p-8 md:p-12 lg:p-16 flex flex-col md:flex-row items-center gap-10 shadow-2xl relative overflow-hidden"
      >
        {/* Decorative Circles */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-forest-green opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-white opacity-20 rounded-full blur-2xl"></div>

        <div className="flex-1 text-center md:text-left relative z-10">
          <h3 className="text-3xl md:text-5xl font-extrabold text-forest-green tracking-tight mb-4">
            Daily Milk Subscription
          </h3>
          <p className="text-forest-green/80 text-lg md:text-xl font-medium mb-8 max-w-lg">
            Never run out again. Get fresh A2 Desi Cow Milk delivered to your doorstep every morning before 7 AM.
          </p>
          <button className="bg-forest-green hover:bg-[#122F23] text-white px-8 py-3.5 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
            Subscribe Now
          </button>
        </div>

        <div className="flex-1 relative z-10 w-full max-w-sm">
          <div className="bg-white/30 backdrop-blur-md border border-white/40 p-6 rounded-2xl shadow-lg flex items-center justify-between">
            <div className="flex items-center gap-4">
               <span className="text-5xl">🥛</span>
               <div>
                  <h4 className="text-xl font-bold text-forest-green">A2 Milk</h4>
                  <p className="text-forest-green/80 font-medium">Daily Drop-off</p>
               </div>
            </div>
            <div className="bg-white text-forest-green px-4 py-2 rounded-full font-bold shadow-sm">
               ₹80/day
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-12 md:py-16 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold tracking-tight text-forest-green mb-2">
            Fresh<span className="text-accent-lime">Drop</span>
          </h2>
          <p className="text-gray-500 font-medium text-sm">
            © {new Date().getFullYear()} FreshDrop Groceries. <br className="md:hidden" />All rights reserved.
          </p>
        </div>
        
        <div className="flex gap-8 text-sm font-semibold text-gray-500">
          <a href="#" className="hover:text-forest-green transition-colors">Privacy</a>
          <a href="#" className="hover:text-forest-green transition-colors">Terms</a>
          <a href="#" className="hover:text-forest-green transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-background-gray">
      <StickyHeader />
      <HeroSection />
      <StoreSection />
      <SubscriptionTeaser />
      <Footer />
    </div>
  );
}

export default App;
