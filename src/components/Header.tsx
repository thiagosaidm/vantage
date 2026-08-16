import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">

        {/* Logo */}
        <a
          href="/"
          className="text-[#D4AF37] hover:text-[#E5C158] transition-colors"
        >
          <span className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Vantage
          </span>
          <span className="text-gray-300 text-sm ml-2 font-medium">
            Consultoria
          </span>
        </a>

        {/* Navegação */}
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#servicos"
            className="text-gray-300 hover:text-[#D4AF37] transition-colors text-sm font-medium"
          >
            Serviços
          </a>

          <a
            href="#sobre"
            className="text-gray-300 hover:text-[#D4AF37] transition-colors text-sm font-medium"
          >
            Sobre
          </a>

          <a
            href="#contato"
            className="text-gray-300 hover:text-[#D4AF37] transition-colors text-sm font-medium"
          >
            Contato
          </a>
        </nav>

        {/* CTA */}
        <a
          href="https://ig.me/m/vantage_consultoria"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-block bg-[#D4AF37] text-black px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-[#E5C158] transition-all duration-300 hover:scale-105"
        >
          Fale com um especialista
        </a>

      </div>
    </header>
  );
};

export default Header;