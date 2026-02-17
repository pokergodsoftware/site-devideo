import React from 'react';
import { Phone, Mail, Instagram, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">Vamos Conversar?</h2>
            <p className="text-gray-400 mb-8 text-lg">
              Seja para eternizar seu casamento, capturar imagens aéreas incríveis ou impulsionar suas vendas no nosso painel, estamos prontos para atender.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-slate-800 p-3 rounded-lg">
                  <Phone className="text-gold-500 h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Telefone / WhatsApp</h4>
                  <p className="text-gray-400">(11) 99999-9999</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                 <div className="bg-slate-800 p-3 rounded-lg">
                  <Mail className="text-gold-500 h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Email</h4>
                  <p className="text-gray-400">contato@dvideo.com.br</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                 <div className="bg-slate-800 p-3 rounded-lg">
                  <Instagram className="text-gold-500 h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Instagram</h4>
                  <p className="text-gray-400">@devideo_filmes</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 p-8 rounded-2xl shadow-xl border border-slate-800">
            <h3 className="text-2xl font-bold text-white mb-6">Envie uma mensagem</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Nome</label>
                  <input type="text" className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:border-gold-500 outline-none" placeholder="Seu nome" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Telefone</label>
                  <input type="tel" className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:border-gold-500 outline-none" placeholder="(00) 00000-0000" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm text-gray-400 mb-1">Interesse</label>
                <select className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:border-gold-500 outline-none">
                  <option>Anúncio em Painel de LED (R$500)</option>
                  <option>Filmagem de Casamento</option>
                  <option>Imagens de Drone</option>
                  <option>Outros</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Mensagem</label>
                <textarea rows={4} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:border-gold-500 outline-none" placeholder="Conte mais sobre o que precisa..."></textarea>
              </div>

              <button type="button" className="w-full bg-gold-600 hover:bg-gold-500 text-white font-bold py-3 rounded-lg transition-colors">
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;