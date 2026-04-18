import React from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag } from 'lucide-react';

const SareeSection = () => {
  const { addToCart } = useCart();
  
  const sarees = [
    { id: 1, name: "Royal Banarasi Silk", price: 12499, displayPrice: "₹12,499", color: "Crimson", img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800" },
    { id: 2, name: "Kanjeevaram Handloom", price: 15999, displayPrice: "₹15,999", color: "Gold", img: "https://images.unsplash.com/photo-1609748341932-f0206c09412b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 3, name: "Chanderi Floral", price: 4299, displayPrice: "₹4,299", color: "Cream", img: "https://images.unsplash.com/photo-1610189012906-4c0aa9b9781e?q=80&w=1174&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 4, name: "Zari Work Saree", price: 8750, displayPrice: "₹8,750", color: "Crimson", img: "https://images.unsplash.com/photo-1609748513078-9ff6232781c5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 5, name: "Organza Drape", price: 5500, displayPrice: "₹5,500", color: "Blue", img: "https://images.unsplash.com/photo-1609748340756-aeb8223d6c64?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 6, name: "Paithani Traditional", price: 11200, displayPrice: "₹11,200", color: "Orange", img: "https://images.unsplash.com/photo-1610030469668-8e9f641aaf27?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  ];

  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-sans font-bold text-gray-900 mb-12 text-center uppercase tracking-wider">
          Exquisite Saree Collection
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {sarees.map((saree) => (
            <div key={saree.id} className="group cursor-pointer">
              {/* Square border (no rounding) */}
              <div className="aspect-[3/4] border border-gray-100 overflow-hidden bg-gray-50">
                <img 
                  src={saree.img} 
                  alt={saree.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              
              {/* Info & Add to Cart */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold text-gold uppercase tracking-widest">{saree.color}</p>
                  <p className="text-sm font-bold text-gray-900 font-sans tracking-tight">{saree.displayPrice}</p>
                </div>
                <h3 className="text-lg font-sans font-bold text-gray-800 group-hover:text-crimson transition-colors h-14 line-clamp-2">{saree.name}</h3>
                <button 
                  onClick={() => addToCart(saree)}
                  className="w-full h-12 border border-brandBlack text-brandBlack text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-crimson hover:text-white hover:border-crimson transition-all duration-500 flex items-center justify-center gap-3 shadow-sm"
                >
                  <ShoppingBag size={14} />
                  Add To Bag
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SareeSection;
