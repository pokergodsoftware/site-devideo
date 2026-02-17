import React from 'react';
import { CheckCircle, MapPin } from 'lucide-react';
import painelImage from '../painel.png';

const LedSection: React.FC = () => {
  return (
    <section id="led" className="py-24 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-slate-950">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-900/20 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 mb-6">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
              </span>
              <span className="font-semibold text-sm">Alta Visibilidade</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
              Seu Anúncio no Coração da Cidade
            </h2>
            <p className="text-xl text-gray-300 mb-8 font-light">
              Nosso painel de LED de alta definição garante que sua marca seja vista por milhares de pessoas todos os dias. Impacto visual garantido dia e noite.
            </p>

            <div className="space-y-4 mb-8">
              {[
                'Localização Estratégica com alto fluxo',
                'Qualidade de Imagem HD',
                'Anúncios de 15 a 30 segundos',
                'Pacotes mensais acessíveis'
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="text-gold-500 h-6 w-6 flex-shrink-0" />
                  <span className="text-gray-200">{item}</span>
                </div>
              ))}
            </div>

            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400">Valor do Investimento</span>
                <div className="flex items-center gap-1 text-gold-400">
                  <MapPin className="h-4 w-4" />
                  <span className="text-xs">Centro da Cidade</span>
                </div>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold text-white">R$ 500,00</span>
                <span className="text-gray-400 mb-1">/ campanha</span>
              </div>
              <p className="text-xs text-gray-500 mt-2">* Consulte condições para pacotes trimestrais.</p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
             <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-800 relative group h-80 w-full bg-black flex items-center justify-center">
                {/* 
                   ATENÇÃO: Substitua o 'src' abaixo pelo caminho da foto "Laço de Ouro" que você enviou.
                   Exemplo: src="/imagens/foto-rua-led.jpg" 
                */}
                <img 
                  src={painelImage}
                  alt="Painel de LED na rua" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60"></div>
                <div className="absolute bottom-4 left-4">
                  <p className="text-white font-bold text-lg">Exemplo Real</p>
                  <p className="text-gray-400 text-sm">Av. N. Faissol</p>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LedSection;
