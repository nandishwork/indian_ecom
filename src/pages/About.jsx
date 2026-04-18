import React from 'react';

const About = () => {
  return (
    <div className="bg-cream min-h-screen font-sans">
      {/* About Banner */}
      <section className="relative h-[80vh] w-full overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-[70%_center] md:bg-right transition-all duration-1000"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1707198730139-18a82262ae08?q=80&w=2125&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
          }}
        >
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        <div className="relative h-full max-w-7xl mx-auto px-10 md:px-12 flex items-center justify-start text-left">
          <div className="space-y-4">
            <span className="text-gold text-[10px] md:text-xs font-bold uppercase tracking-[0.5em] block">Since 2024</span>
            <h1 className="text-5xl md:text-8xl font-playfair font-black text-white uppercase tracking-widest leading-none">Our <br/> Story</h1>
          </div>
        </div>
      </section>

      {/* Rooted in India Section - Tighter Spacing */}
      <section className="bg-white py-16 px-6 lg:px-20 border-b border-gold/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-gold">Rooted in India</h2>
            <h3 className="text-3xl md:text-4xl font-playfair font-black text-brandBlack leading-tight">
              A Journey Through <br/> Seven Decades of <br/> <span className="text-crimson italic">Pure Artistry.</span>
            </h3>
            <p className="text-brandBlack/60 font-sans leading-relaxed max-w-lg text-sm">
              Every Gajraa creation is a collaboration between time-honored traditions and visionary design. 
              We don't just sell sarees; we preserve the rhythmic click of the handloom and the whispered legacy 
              of the weaver's touch.
            </p>
            <div className="pt-2 flex items-center gap-10">
              <div className="text-center">
                <span className="block text-xl font-playfair font-bold text-brandBlack">200+</span>
                <span className="text-[9px] uppercase tracking-widest text-gold font-bold">Master Weavers</span>
              </div>
              <div className="text-center">
                <span className="block text-xl font-playfair font-bold text-brandBlack">15+</span>
                <span className="text-[9px] uppercase tracking-widest text-gold font-bold">Handloom Hubs</span>
              </div>
            </div>
          </div>
          <div className="flex-1 w-full relative">
            <div className="aspect-square w-full max-w-md mx-auto bg-gray-100 overflow-hidden border-[12px] border-white shadow-2xl relative z-10 transition-transform duration-700 hover:scale-[1.02]">
              <img 
                src="https://images.unsplash.com/photo-1747847471037-b0aa4046507d?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Heritage Textile" 
                className="w-full h-full object-cover object-[center_15%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content - Tighter */}
      <main className="max-w-4xl mx-auto px-6 py-16 space-y-16">
        
        {/* The Legacy */}
        <div className="text-center space-y-6">
          <h2 className="text-2xl font-playfair font-bold text-brandBlack italic underline decoration-gold underline-offset-8">The Legacy of Gajraa</h2>
          <p className="text-base text-brandBlack/70 leading-relaxed font-sans max-w-2xl mx-auto">
            At Gajraa, we believe that a saree is not just a garment. 
            Born from a desire to preserve the vanishing arts of Indian handlooms, we bridge the gap between 
            the master weavers and the modern woman.
          </p>
        </div>

        {/* Philosophy Details - Reimagined Layout (No Boxes) */}
        <div className="relative border-t border-gold/10 pt-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative">
            {/* Center Divider for Desktop */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gold/20 -translate-x-1/2"></div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl font-playfair italic text-gold/30">01.</span>
                <h3 className="text-xl font-playfair font-black text-brandBlack uppercase tracking-wider">Ethical Craft</h3>
              </div>
              <p className="text-sm text-brandBlack/70 leading-relaxed font-sans">
                We work directly with over 200 artisans, ensuring fair wages and preserving traditional techniques.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl font-playfair italic text-gold/30">02.</span>
                <h3 className="text-xl font-playfair font-black text-brandBlack uppercase tracking-wider">Modern Vision</h3>
              </div>
              <p className="text-sm text-brandBlack/70 leading-relaxed font-sans">
                While our roots are traditional, our aesthetic is minimalist. We curate pieces that are as comfortable in a board meeting as at a wedding.
              </p>
            </div>
          </div>
        </div>

        {/* The Gajraa Process */}
        <div className="pt-16 space-y-12">
          <div className="text-center space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-gold">The Craftsmanship</h4>
            <h2 className="text-3xl font-playfair font-black text-brandBlack">How a Gajraa is Born</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-3 px-4">
              <div className="h-12 w-12 mx-auto flex items-center justify-center border border-gold/20 text-gold font-playfair italic text-xl">
                I
              </div>
              <h3 className="text-base font-bold font-playfair uppercase tracking-widest text-brandBlack">The Curation</h3>
              <p className="text-xs text-brandBlack/60 leading-relaxed">
                Handpicked Mulberry silk and pure Zari from the heart of Banaras.
              </p>
            </div>
            <div className="space-y-3 px-4">
              <div className="h-12 w-12 mx-auto flex items-center justify-center border border-gold/20 text-gold font-playfair italic text-xl">
                II
              </div>
              <h3 className="text-base font-bold font-playfair uppercase tracking-widest text-brandBlack">The Weave</h3>
              <p className="text-xs text-brandBlack/60 leading-relaxed">
                Master artisans weaving complex motifs that tell stories of forgotten empires.
              </p>
            </div>
            <div className="space-y-3 px-4">
              <div className="h-12 w-12 mx-auto flex items-center justify-center border border-gold/20 text-gold font-playfair italic text-xl">
                III
              </div>
              <h3 className="text-base font-bold font-playfair uppercase tracking-widest text-brandBlack">The Finish</h3>
              <p className="text-xs text-brandBlack/60 leading-relaxed">
                Rigorous 12-point quality check and traditional steam finishing.
              </p>
            </div>
          </div>
        </div>

        {/* Closing Thought */}
        <div className="pt-16 text-center">
          <div className="inline-block h-12 w-px bg-gold/30 mb-6"></div>
          <p className="text-xl font-playfair italic text-brandBlack max-w-xl mx-auto leading-relaxed">
            "Woven with love, tradition, and a touch of gold. Gajraa is our tribute to the enduring spirit of the Indian woman."
          </p>
          <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.3em] text-gold">Founder, Gajraa Luxury</p>
        </div>

        {/* Final CTA */}
        <div className="pt-12 pb-8 text-center">
          <a 
            href="/shop" 
            className="inline-block px-10 py-4 bg-brandBlack text-white text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-crimson transition-all duration-500"
          >
            Explore the Collection
          </a>
        </div>

      </main>
    </div>
  );
};

export default About;
