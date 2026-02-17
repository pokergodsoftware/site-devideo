import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/1920/1080?grayscale&blur=2" 
          alt="Background Camera Drone" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/60 to-slate-900"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-16">
        <span className="inline-block py-1 px-3 rounded-full bg-gold-500/20 text-gold-400 text-sm font-semibold tracking-wider mb-6 border border-gold-500/30">
          PRODUÇÃO AUDIOVISUAL & PUBLICIDADE
        </span>
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
          Eternize Momentos <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-yellow-200">
            Amplifique Sua Marca
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light">
          Especialistas em filmagem de casamentos, imagens aéreas com drone e publicidade de alto impacto em nosso Painel de LED estratégico.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="#contact" className="px-8 py-4 bg-gold-600 hover:bg-gold-500 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-lg shadow-gold-600/20">
            Solicitar Orçamento
          </a>
          <a href="#led" className="px-8 py-4 bg-transparent border border-white text-white font-bold rounded-full hover:bg-white/10 transition-all">
            Anunciar no LED (R$500)
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/50">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;