import {
  Workflow,
  BarChart3,
  FileSpreadsheet,
  Database,
  GitBranch,
} from 'lucide-react';

const servicos = [
  {
    title: "Automação de Processos",
    description:
      "Automatização de tarefas repetitivas, reduzindo trabalho manual e aumentando a produtividade.",
    icon: Workflow,
  },
  {
    title: "Dashboards & Power BI",
    description:
      "Dashboards interativos e indicadores que transformam dados em informações para tomada de decisão.",
    icon: BarChart3,
  },
  {
    title: "Excel & Planilhas Inteligentes",
    description:
      "Planilhas automatizadas, fórmulas avançadas, controles e soluções personalizadas em Excel.",
    icon: FileSpreadsheet,
  },
  {
    title: "Tratamento & Análise de Dados",
    description:
      "Organização, limpeza e transformação de dados para gerar informações confiáveis e úteis.",
    icon: Database,
  },
  {
    title: "Integração de Sistemas",
    description:
      "Integração entre sistemas, APIs e fontes de dados para eliminar tarefas manuais e conectar processos.",
    icon: GitBranch,
  },
];

const ServiceCard: React.FC<{
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}> = ({ title, description, icon: Icon }) => (
  <div className="group bg-slate-800/80 rounded-xl p-6 border border-slate-700 hover:border-[#D4AF37]/50 hover:bg-slate-800 hover:shadow-xl hover:shadow-black/20 transition-all duration-300">
    <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#D4AF37]/10 mb-5 group-hover:bg-[#D4AF37]/20 transition-colors duration-300">
      <Icon className="w-6 h-6 text-[#D4AF37]" />
    </div>

    <h3 className="text-white font-semibold text-lg mb-3">
      {title}
    </h3>

    <p className="text-gray-400 text-sm leading-relaxed">
      {description}
    </p>
  </div>
);

const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-[#D4AF37] text-sm font-semibold uppercase tracking-wider">
            Soluções
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
            Nossos Serviços
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-4">
            Soluções em tecnologia, dados e automação para tornar
            processos mais eficientes e apoiar decisões estratégicas.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {servicos.map((item) => (
            <ServiceCard
              key={item.title}
              title={item.title}
              description={item.description}
              icon={item.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;