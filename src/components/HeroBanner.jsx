import React from 'react';

const HeroBanner = () => {
  return (
    <section className="relative min-h-[85vh] md:h-[95vh] w-full overflow-hidden bg-white">
      {/* Background Image - Optimized for Head Visibility across all devices */}
      <img 
        src="https://images.unsplash.com/photo-1616756141603-6d37d5cde2a2?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Gajraa Luxe Heritage"
        className="absolute inset-0 w-full h-full object-cover object-[70%_15%] md:object-[right_top] transition-opacity duration-1000"
      />
      {/* Adjusted overlay to exactly 45% for a balanced look between visibility and brightness */}
      <div className="absolute inset-0 bg-black/45 md:bg-gradient-to-r md:from-black/75 md:via-black/45 md:to-transparent"></div>

      {/* Content Container */}
      <div className="relative h-full max-w-7xl mx-auto px-6 lg:px-8 flex flex-col justify-center items-center md:items-start text-center md:text-left py-20 md:py-0">
        <div className="max-w-xl space-y-4 md:space-y-6">
          <span className="inline-block py-1.5 px-5 bg-gold text-white text-[10px] md:text-xs font-poppins font-bold uppercase tracking-[0.3em] rounded-full shadow-lg">
            Luxe Heritage 2024
          </span>
          
          <h2 className="text-4xl md:text-7xl font-playfair font-black text-white leading-[1.1] md:leading-tight drop-shadow-md">
            Timeless <br className="hidden md:block" />
            <span className="text-gold italic">Indian</span> Essence.
          </h2>
          
          {/* Whiter, cleaner text block with optimized shadow */}
          <div className="relative">
            <p className="text-base md:text-xl text-white font-poppins font-medium leading-relaxed max-w-md mx-auto md:mx-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
              Woven with precision and steeped in tradition. Discover the 
              luxury of hand-crafted elegance for your finest moments.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-6 w-full sm:w-auto">
            <button className="px-10 py-4 bg-crimson text-white rounded-full font-poppins font-semibold hover:bg-gold transition-all duration-500 shadow-xl flex items-center justify-center gap-2">
              Shop Now
              <span className="text-xl">→</span>
            </button>
            <button className="px-10 py-4 bg-white/20 border border-white/40 text-white rounded-full font-poppins font-semibold hover:bg-white hover:text-black transition-all duration-500 backdrop-blur-md">
              The Story
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
