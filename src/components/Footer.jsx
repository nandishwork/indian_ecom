import React from 'react';
import { ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-16 px-6 lg:px-20 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-white/10 pb-16">
          
          {/* Logo and Newsletter */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-playfair font-black tracking-widest text-white mb-6 uppercase">Gajraa</h2>
              <p className="text-sm text-white/50 leading-relaxed max-w-xs">
                Defining modern luxury through timeless craftsmanship and minimalist aesthetics. Join our inner circle for exclusive drops and private sales.
              </p>
            </div>
            
            <div className="relative max-w-xs group">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="w-full bg-transparent border-b border-white/30 py-3 text-[10px] tracking-[0.2em] focus:outline-none focus:border-gold transition-colors placeholder:text-white/30"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-white/50 group-hover:text-white transition-colors">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Collections Column */}
          <div>
            <h4 className="text-[10px] font-bold tracking-[0.3em] text-white/40 uppercase mb-8">Collections</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-gold transition-colors">Women</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Men</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Accessories</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Seasonal Sale</a></li>
            </ul>
          </div>

          {/* Assistance Column */}
          <div>
            <h4 className="text-[10px] font-bold tracking-[0.3em] text-white/40 uppercase mb-8">Assistance</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-gold transition-colors">Shipping & Delivery</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Track Your Order</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Customer Care</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Size Guide</a></li>
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h4 className="text-[10px] font-bold tracking-[0.3em] text-white/40 uppercase mb-8">Legal</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-gold transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Accessibility</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] tracking-[0.2em] text-white/30 uppercase">
            © 2026 GAJRAA LUXURY RETAIL. ALL RIGHTS RESERVED.
          </p>
          
          <div className="flex items-center gap-12">
            <div className="text-[10px] tracking-[0.2em] text-white/30 uppercase">
              IND / ENGLISH
            </div>
            <div className="text-[10px] tracking-[0.2em] text-white/30 uppercase">
              DESIGNED BY ARTISANS
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
