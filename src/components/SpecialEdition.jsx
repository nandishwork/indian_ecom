import React from 'react';

const SpecialEdition = () => {
  return (
    <section className="bg-cream py-20 px-4 md:px-0 border-t border-gold/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-16">
        
        {/* Details Container - Left Side */}
        <div className="w-full md:w-1/2 space-y-8 order-2 md:order-1 px-4 md:px-0">
          <div className="space-y-4">
            <span className="inline-block py-1 px-4 bg-crimson text-white text-[10px] font-sans font-bold uppercase tracking-[0.3em] shadow-lg">
              Limited Edition Release
            </span>
            <h2 className="text-4xl md:text-6xl font-playfair font-black text-brandBlack leading-tight">
              The Maharanis <br /> 
              <span className="text-gold italic">Zardozi</span> Masterpiece
            </h2>
          </div>
          
          <div className="space-y-4">
            <p className="text-lg text-brandBlack/70 font-sans leading-relaxed border-l-4 border-gold pl-6 py-2 italic font-medium">
              "A symphony of gold threads and pure royal silk, handcrafted over 400 hours by master artisans."
            </p>
            <p className="text-base text-brandBlack/60 font-sans leading-relaxed">
              This limited edition saree features authentic silver-dipped gold zari work on a base of hand-spun mulberry silk. 
              Only 5 pieces were ever created, each numbered and accompanied by a certificate of authenticity.
            </p>
          </div>

          <div className="flex items-end gap-4">
            <span className="text-3xl font-sans font-bold text-crimson">₹85,000</span>
            <span className="text-sm font-sans text-brandBlack/40 line-through mb-1">₹1,20,000</span>
          </div>

          <div className="pt-4">
            <button className="px-12 py-5 bg-brandBlack text-white text-sm font-sans font-bold uppercase tracking-widest hover:bg-gold transition-all duration-500 shadow-2xl flex items-center gap-4 group">
              Inquire Now
              <span className="text-xl group-hover:translate-x-2 transition-transform">→</span>
            </button>
          </div>
          
          <div className="pt-8 flex gap-8">
            <div className="text-center">
              <p className="text-2xl font-playfair font-bold text-gold">05</p>
              <p className="text-[10px] font-sans uppercase text-brandBlack/50 tracking-tighter">Units Made</p>
            </div>
            <div className="w-px h-10 bg-gold/30"></div>
            <div className="text-center">
              <p className="text-2xl font-playfair font-bold text-gold">400+</p>
              <p className="text-[10px] font-sans uppercase text-brandBlack/50 tracking-tighter">Hours of Work</p>
            </div>
            <div className="w-px h-10 bg-gold/30"></div>
            <div className="text-center">
              <p className="text-2xl font-playfair font-bold text-gold">100%</p>
              <p className="text-[10px] font-sans uppercase text-brandBlack/50 tracking-tighter">Pure Jari</p>
            </div>
          </div>
        </div>

        {/* Image Container - Right Side */}
        <div className="w-full md:w-1/2 order-1 md:order-2">
          <div className="relative group overflow-hidden border-[12px] border-white shadow-[20px_20px_0px_0px_rgba(212,175,55,0.15)]">
            <img 
              src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200" 
              alt="Limited Edition Saree Detail" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            {/* Elegant glass overlay on corner */}
            <div className="absolute top-0 right-0 p-6 bg-white/10 backdrop-blur-md border-b border-l border-white/20">
              <p className="text-[10px] font-sans font-bold text-white uppercase tracking-[0.2em]">Authentic</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default SpecialEdition;
