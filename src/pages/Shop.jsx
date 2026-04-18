import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag } from 'lucide-react';

const Shop = () => {
  const { addToCart } = useCart();
  const [priceRange, setPriceRange] = useState(20000);
  const [selectedColor, setSelectedColor] = useState('All');

  const products = [
    { id: 1, name: "Royal Banarasi Silk", price: 12499, color: "Crimson", img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800" },
    { id: 2, name: "Kanjeevaram Handloom", price: 15999, color: "Gold", img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800" },
    { id: 3, name: "Chanderi Floral", price: 4299, color: "Cream", img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800" },
    { id: 4, name: "Zari Work Saree", price: 8750, color: "Crimson", img: "https://images.unsplash.com/photo-1610030469069-cb6620bea733?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 5, name: "Organza Drape", price: 5500, color: "Blue", img: "https://images.unsplash.com/photo-1610189013429-a703f4b245cf?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 6, name: "Paithani Traditional", price: 11200, color: "Orange", img: "https://images.unsplash.com/photo-1705164454907-a04fe248f675?q=80&w=792&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 7, name: "Silk Masterpiece", price: 18500, color: "Gold", img: "https://images.unsplash.com/photo-1610030469668-8e9f641aaf27?q=80&w=800" },
    { id: 8, name: "Midnight Saree", price: 9200, color: "Black", img: "https://images.unsplash.com/photo-1609748513078-9ff6232781c5?q=80&w=800" },
    { id: 9, name: "Emerald Weave", price: 14000, color: "Green", img: "https://images.unsplash.com/photo-1609748341932-f0206c09412b?q=80&w=800" },
  ];

  const colors = ['All', 'Crimson', 'Gold', 'Cream', 'Blue', 'Orange', 'Black', 'Green'];

  const filteredProducts = products.filter(p => 
    (selectedColor === 'All' || p.color === selectedColor) && 
    p.price <= priceRange
  );

  return (
    <div className="bg-white min-h-screen pt-12 pb-24 px-4 font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-sans font-bold text-gray-900 border-b-2 border-gold inline-block pb-2 uppercase tracking-widest">
            The Saree Shop
          </h1>
        </header>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-64 space-y-10 shrink-0">
            {/* Price Filter */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Price Range</h3>
              <div className="space-y-4">
                <input 
                  type="range" 
                  min="3000" 
                  max="20000" 
                  step="500"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-crimson cursor-pointer"
                />
                <div className="flex justify-between text-sm font-semibold">
                  <span>₹3,000</span>
                  <span className="text-crimson">Up to ₹{priceRange.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Color Filter */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Select Color</h3>
              <div className="flex flex-wrap gap-2">
                {colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 text-xs font-bold transition-all duration-300 border ${
                      selectedColor === color 
                      ? 'bg-crimson text-white border-crimson' 
                      : 'bg-transparent text-gray-800 border-gray-200 hover:border-gold'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="group cursor-pointer">
                    <div className="aspect-[3/4] border border-gray-100 overflow-hidden relative">
                      <img 
                        src={product.img} 
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-6 space-y-3">
                      <div className="flex items-center justify-between">
                        <p className="text-[10px] font-bold text-gold uppercase tracking-widest">{product.color}</p>
                        <p className="text-sm font-bold text-gray-900 font-sans tracking-tight">₹{product.price.toLocaleString()}</p>
                      </div>
                      <h3 className="text-lg font-sans font-bold text-gray-800 group-hover:text-crimson transition-colors min-h-[56px] line-clamp-2">
                        {product.name}
                      </h3>
                      <button 
                        onClick={() => addToCart(product)}
                        className="w-full h-12 border border-brandBlack text-brandBlack text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-brandBlack hover:text-white transition-all duration-500 group-hover:border-crimson group-hover:bg-crimson group-hover:text-white flex items-center justify-center gap-3 shadow-sm"
                      >
                        <ShoppingBag size={14} />
                        Add To Bag
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-64 flex flex-col items-center justify-center border-2 border-dashed border-gray-100 italic text-gray-400 font-sans">
                No sarees found in this color or price range.
              </div>
            )}
          </main>

        </div>
      </div>
    </div>
  );
};

export default Shop;
