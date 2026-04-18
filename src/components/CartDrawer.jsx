import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartDrawer = () => {
  const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart, totalPrice, isCartOpen, setIsCartOpen } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 transition-opacity"
        onClick={() => setIsCartOpen(false)}
      ></div>

      {/* Drawer */}
      <div className="absolute inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl flex flex-col transform transition-transform duration-500 ease-in-out">
        
        {/* Header */}
        <div className="px-6 py-6 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="text-crimson" size={24} />
            <h2 className="text-xl font-playfair font-black uppercase tracking-widest text-gray-900">Your Bag</h2>
          </div>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center space-y-4 opacity-40">
              <ShoppingBag size={64} strokeWidth={1} />
              <p className="font-sans italic">Your bag is empty.</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 border-b border-gray-50 pb-6">
                <div className="w-24 h-32 bg-gray-100 shrink-0 border border-gray-100">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 font-sans tracking-tight">{item.name}</h3>
                    <p className="text-[10px] text-gold font-bold uppercase tracking-widest">{item.color || 'Premium'}</p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-gray-200">
                      <button 
                        onClick={() => decreaseQuantity(item.id)}
                        className="p-2 hover:bg-gray-50 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-xs font-bold font-sans">{item.quantity}</span>
                      <button 
                        onClick={() => increaseQuantity(item.id)}
                        className="p-2 hover:bg-gray-50 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <p className="text-sm font-bold text-gray-900 font-sans">₹{(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="self-start p-2 text-gray-300 hover:text-crimson transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="px-6 py-8 bg-gray-50 space-y-6">
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <p className="text-sm font-sans text-gray-500 uppercase tracking-widest">Subtotal</p>
              <p className="text-2xl font-bold text-gray-900 font-sans">₹{totalPrice.toLocaleString()}</p>
            </div>
            <p className="text-[10px] text-gray-400 font-sans text-center">Shipping and taxes calculated at checkout.</p>
            <button className="w-full py-5 bg-crimson text-white text-xs font-bold uppercase tracking-[0.3em] hover:bg-black transition-all duration-500 shadow-xl">
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
