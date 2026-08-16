import React from 'react';
import { Star } from 'lucide-react';

const depoimentos = [
  {
    nome: 'Emanuelly D.',
    cargo: 'Gestora de Contabilidade',
    iniciais: 'AS',
    nota: 5,
    texto:
      'Conseguimos automatizar tarefas que antes tomavam horas da equipe. O processo ficou muito mais rápido e organizado.',
  },
  {
    nome: 'Carlos A.',
    cargo: 'Gestor Predial',
    iniciais: 'CL',
    nota: 5,
    texto:
      'O dashboard facilitou muito o acompanhamento dos nossos indicadores. Agora conseguimos visualizar os resultados de forma muito mais clara.',
  },
  {
    nome: 'Mariana C.',
    cargo: 'Coordenadora Administrativa',
    iniciais: 'MC',
    nota: 5,
    texto:
      'A organização dos dados e das planilhas trouxe muito mais controle para nossa operação e reduziu bastante o trabalho manual.',
  },
];

const Testimonials: React.FC = () => {
  return (
    <section id="depoimentos" className="bg-slate-900 py-20">
      <div className="container mx-auto px-4">

        {/* Cabeçalho */}
        <div className="text-center mb-12">
          <span className="text-[#D4AF37] text-sm font-semibold uppercase tracking-widest">
            Depoimentos
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
            O que nossos clientes dizem
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-4">
            Soluções pensadas para simplificar processos, organizar
            informações e gerar resultados.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">

          {depoimentos.map((depoimento) => (
            <div
              key={depoimento.nome}
              className="
                bg-slate-800
                border border-slate-700
                rounded-xl
                p-6
                hover:border-[#D4AF37]/50
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >

              {/* Estrelas */}
              <div className="flex gap-1 mb-5">
                {[...Array(depoimento.nota)].map((_, index) => (
                  <Star
                    key={index}
                    className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]"
                  />
                ))}
              </div>

              {/* Depoimento */}
              <p className="text-gray-300 leading-relaxed mb-8">
                "{depoimento.texto}"
              </p>

              {/* Cliente */}
              <div className="flex items-center gap-4">

                <div className="
                  w-12
                  h-12
                  rounded-full
                  bg-[#D4AF37]/10
                  border
                  border-[#D4AF37]/30
                  flex
                  items-center
                  justify-center
                ">
                  <span className="text-[#D4AF37] font-bold">
                    {depoimento.iniciais}
                  </span>
                </div>

                <div>
                  <p className="text-white font-semibold">
                    {depoimento.nome}
                  </p>

                  <p className="text-gray-500 text-sm">
                    {depoimento.cargo}
                  </p>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Testimonials;