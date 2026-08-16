import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-12">
      <div className="container mx-auto px-4">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Marca */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-3">
              Vantage
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Tecnologia, automação e dados para tornar processos
              mais eficientes e apoiar decisões melhores.
            </p>
          </div>

          {/* Navegação */}
          <div>
            <h4 className="text-white font-semibold mb-4">
              Navegação
            </h4>

            <div className="flex flex-col gap-3">
              <a
                href="#servicos"
                className="text-gray-400 hover:text-[#D4AF37] transition-colors text-sm"
              >
                Serviços
              </a>

              <a
                href="#contato"
                className="text-gray-400 hover:text-[#D4AF37] transition-colors text-sm"
              >
                Contato
              </a>

              <a
                href="#"
                className="text-gray-400 hover:text-[#D4AF37] transition-colors text-sm"
              >
                Política de Privacidade
              </a>

              <a
                href="#"
                className="text-gray-400 hover:text-[#D4AF37] transition-colors text-sm"
              >
                Termos de Uso
              </a>
            </div>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-white font-semibold mb-4">
              Fale conosco
            </h4>

            <div className="flex flex-col gap-3">

              <a
                href="mailto:consultoriavantage@gmail.com"
                className="text-gray-400 hover:text-[#D4AF37] transition-colors text-sm"
              >
                consultoriavantage@gmail.com
              </a>

              <a
                href="https://ig.me/m/vantage_consultoria"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#D4AF37] transition-colors text-sm"
              >
                Fale conosco pelo Instagram
              </a>

              <a
                href="#contato"
                className="text-gray-400 hover:text-[#D4AF37] transition-colors text-sm"
              >
                Solicitar orçamento
              </a>

            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-10 pt-6 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3">

            <p className="text-gray-500 text-xs">
              © {new Date().getFullYear()} Vantage Consultoria.
              Todos os direitos reservados.
            </p>

            <p className="text-gray-500 text-xs">
              Automação • Dados • Tecnologia
            </p>

          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;