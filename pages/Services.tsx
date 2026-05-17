import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, PieChart, Shield, Users, Briefcase, Building, ChevronRight } from 'lucide-react';

const ServiceCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
  color: 'blue' | 'green' | 'purple' | 'orange';
}> = ({ icon, title, description, link, color }) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-corporate hover:bg-corporate hover:text-white',
    green: 'bg-green-50 text-growth hover:bg-growth hover:text-white',
    purple: 'bg-purple-50 text-purple-600 hover:bg-purple-600 hover:text-white',
    orange: 'bg-orange-50 text-orange-600 hover:bg-orange-600 hover:text-white',
  };

  return (
    <div className="bg-white rounded-2xl p-8 shadow-card border border-gray-100 hover:shadow-2xl transition-all duration-300 group">
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors duration-300 ${colorClasses[color]}`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 mb-6 leading-relaxed text-sm">
        {description}
      </p>
      <Link to={link} className="inline-flex items-center gap-2 font-semibold text-gray-900 group-hover:text-corporate transition-colors">
        Detalhes <ChevronRight size={16} />
      </Link>
    </div>
  );
};

export const Services: React.FC = () => {
  return (
    <div className="pt-24 pb-20">
      <div className="bg-corporate-light/30 py-20 mb-16 border-b border-corporate-light">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-corporate mb-4">Nossos Serviços</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Soluções integradas para cada etapa da vida da sua empresa.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceCard 
            icon={<FileText size={28} />}
            title="Contabilidade Consultiva"
            description="Muito além do básico. Transformamos seus dados contábeis em informações estratégicas para tomada de decisão."
            link="/contabilidade"
            color="blue"
          />
          <ServiceCard 
            icon={<Shield size={28} />}
            title="Planejamento Tributário"
            description="Estudo aprofundado para redução legal da carga tributária. Recuperação de créditos e revisão fiscal."
            link="/tributario"
            color="purple"
          />
          <ServiceCard 
            icon={<PieChart size={28} />}
            title="BPO Financeiro"
            description="Terceirização completa do departamento financeiro. Contas a pagar, receber, faturamento e conciliação."
            link="/financeiro"
            color="green"
          />
          <ServiceCard 
            icon={<Building size={28} />}
            title="Abertura de Empresas"
            description="Processo rápido e sem burocracia. Orientação sobre o melhor tipo jurídico e regime tributário inicial."
            link="/contato"
            color="orange"
          />
          <ServiceCard 
            icon={<Users size={28} />}
            title="Departamento Pessoal"
            description="Gestão completa da folha de pagamento, eSocial, benefícios e conformidade trabalhista."
            link="/contato"
            color="blue"
          />
          <ServiceCard 
            icon={<Briefcase size={28} />}
            title="Consultoria MEI"
            description="Apoio especializado para microempreendedores. Regularização, declaração anual e desenquadramento."
            link="/contato"
            color="green"
          />
        </div>
      </div>
    </div>
  );
};
