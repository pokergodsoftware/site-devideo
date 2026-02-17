import React from 'react';
import { Video, Aperture, Plane } from 'lucide-react';
import { ServiceItem } from '../types';
import casamentoImage from '../casamento.jpg';

const services: ServiceItem[] = [
  {
    id: 'wedding',
    title: 'Casamentos e Eventos',
    description: 'Cobertura cinematográfica completa do seu grande dia. Capturamos a emoção, os detalhes e a alegria com equipamentos de última geração.',
    icon: <Video className="w-8 h-8 text-gold-500" />,
    image: casamentoImage
  },
  {
    id: 'drone',
    title: 'Filmagens com Drone',
    description: 'Perspectivas únicas e impressionantes. Imagens aéreas em 4K perfeitas para eventos ao ar livre, inspeções imobiliárias e vídeos institucionais.',
    icon: <Plane className="w-8 h-8 text-gold-500" />,
    image: 'https://picsum.photos/600/400?random=2'
  },
  {
    id: 'led',
    title: 'Publicidade em LED',
    description: 'Seu negócio em destaque no ponto mais movimentado da cidade. Alta visibilidade dia e noite para maximizar suas vendas.',
    price: 'A partir de R$500',
    icon: <Aperture className="w-8 h-8 text-gold-500" />,
    image: 'https://picsum.photos/600/400?random=3'
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">Nossos Serviços</h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Qualidade técnica e criatividade para entregar o melhor resultado, seja na tela do cinema ou no outdoor digital.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="group relative overflow-hidden rounded-2xl bg-slate-800 hover:shadow-2xl hover:shadow-gold-500/10 transition-all duration-300 border border-slate-700">
              <div className="h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-slate-900/50 rounded-xl border border-slate-600">
                    {service.icon}
                  </div>
                  {service.price && (
                    <span className="bg-gold-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {service.price}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed mb-4">
                  {service.description}
                </p>
                <a href="#contact" className="text-gold-400 hover:text-gold-300 font-semibold inline-flex items-center text-sm">
                  Saiba mais &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
