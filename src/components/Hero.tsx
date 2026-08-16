import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="bg-slate-900 py-24">
      <div className="container mx-auto px-4 md:px-16 text-center">
        
        <span className="inline-block mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
          Tecnologia para negócios
        </span>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
          Transforme processos.
          <br />
          <span className="text-[#D4AF37]">
            Potencialize resultados.
          </span>
        </h1>

        <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
          Automatizamos processos, organizamos dados e desenvolvemos
          soluções personalizadas para tornar sua empresa mais eficiente.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#servicos"
            className="inline-block bg-[#D4AF37] text-black px-8 py-3 rounded-full font-medium hover:bg-[#E5C158] transition-colors"
          >
            Conheça nossas soluções
          </a>

        </div>

        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
          <span className="text-base md:text-lg font-semibold text-[#D4AF37]">
            Automação de Processos
          </span>

          <span className="hidden sm:block text-slate-600">
            •
          </span>

          <span className="text-base md:text-lg font-semibold text-[#D4AF37]">
            Dados para Decisões
          </span>

          <span className="hidden sm:block text-slate-600">
            •
          </span>

          <span className="text-base md:text-lg font-semibold text-[#D4AF37]">
            Soluções Personalizadas
          </span>
        </div>

      </div>
    </section>
  );
};

export default Hero;