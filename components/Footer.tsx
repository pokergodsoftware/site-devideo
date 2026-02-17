import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Dvídeo Filmes. Todos os direitos reservados.
        </p>
        <p className="text-gray-600 text-xs mt-2">
          Desenvolvido com React.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
