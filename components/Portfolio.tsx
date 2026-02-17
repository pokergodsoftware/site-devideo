import React from 'react';
import { Play } from 'lucide-react';

const Portfolio: React.FC = () => {
  const projects = [1, 2, 3, 4, 5, 6];

  return (
    <section id="portfolio" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-2">Portfólio Recente</h2>
            <div className="w-20 h-1 bg-gold-500 rounded-full"></div>
          </div>
          <button className="text-gray-400 hover:text-white transition-colors text-sm font-semibold uppercase tracking-wider border-b border-gray-700 hover:border-white pb-1">
            Ver galeria completa
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((item) => (
            <div key={item} className="group relative aspect-video bg-slate-800 rounded-xl overflow-hidden cursor-pointer">
              <img 
                src={`https://picsum.photos/600/400?random=${item + 10}`}
                alt="Portfolio Item"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex flex-col items-center">
                  <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center mb-3 shadow-lg">
                    <Play className="h-5 w-5 text-white ml-1" />
                  </div>
                  <h3 className="text-white font-bold text-lg">Casamento Silva & Souza</h3>
                  <span className="text-gray-300 text-sm">Filmagem & Drone</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;