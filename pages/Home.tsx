import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Shield, Users, PieChart, FileText, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export const Home: React.FC = () => {
  const chartData = [
    { name: 'Jan', value: 4000 },
    { name: 'Fev', value: 3000 },
    { name: 'Mar', value: 5000 },
    { name: 'Abr', value: 4500 },
    { name: 'Mai', value: 6000 },
    { name: 'Jun', value: 5500 },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-corporate overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute inset-0 z-0 opacity-20">
             <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
             <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-growth rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-growth-light border border-white/20 backdrop-blur-sm text-sm font-medium">
                <span className="w-2 h-2 bg-growth rounded-full animate-pulse"></span>
                Consultoria Premiada 2024
              </div>
              <h1 className="text-5xl lg:text-7xl font-display font-bold text-white leading-tight">
                Gestão que faz <br/> seu negócio <span className="text-transparent bg-clip-text bg-gradient-to-r from-growth-light to-growth">evoluir</span>
              </h1>
              <p className="text-xl text-blue-100 max-w-xl leading-relaxed">
                Transforme a complexidade tributária em vantagem competitiva. Há 15 anos entregando conformidade e lucratividade para empresas de alta performance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/simulacao" className="bg-growth hover:bg-growth-dark text-white px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:-translate-y-1 shadow-lg shadow-growth/30 flex items-center justify-center gap-2">
                  Simular Economia <ArrowRight size={20} />
                </Link>
                <Link to="/contato" className="bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center">
                  Falar com Especialista
                </Link>
              </div>
            </div>

            {/* Hero Visualization */}
            <div className="hidden lg:block relative animate-fade-in-left">
              <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-2xl relative">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-white font-bold text-lg">Crescimento Projetado</h3>
                    <p className="text-blue-200 text-sm">Últimos 6 meses</p>
                  </div>
                  <div className="bg-growth/20 p-2 rounded-lg text-growth-light">
                    <TrendingUp size={24} />
                  </div>
                </div>
                <div className="h-64">
                   <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                        cursor={{fill: 'rgba(255,255,255,0.1)'}}
                      />
                      <Bar dataKey="value" fill="#00A86B" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -right-6 bg-white text-corporate p-4 rounded-xl shadow-xl flex items-center gap-3 animate-bounce-slow">
                  <div className="bg-green-100 p-2 rounded-full text-green-600">
                    <CheckCircle size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold">Economia Gerada</p>
                    <p className="text-xl font-bold font-display">R$ 45 Milhões</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-100">
             <div className="p-4">
               <div className="text-4xl font-display font-bold text-corporate mb-1">850+</div>
               <div className="text-gray-500 font-medium">Clientes Ativos</div>
             </div>
             <div className="p-4">
               <div className="text-4xl font-display font-bold text-growth mb-1">15</div>
               <div className="text-gray-500 font-medium">Anos de Mercado</div>
             </div>
             <div className="p-4">
               <div className="text-4xl font-display font-bold text-corporate mb-1">1200</div>
               <div className="text-gray-500 font-medium">Empresas Abertas</div>
             </div>
             <div className="p-4">
               <div className="text-4xl font-display font-bold text-growth mb-1">98%</div>
               <div className="text-gray-500 font-medium">Satisfação</div>
             </div>
           </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-corporate font-display font-bold text-3xl md:text-4xl mb-4">Soluções Completas para sua Empresa</h2>
            <p className="text-gray-600 text-lg">
              Integramos contabilidade, finanças e tecnologia para oferecer uma visão 360º do seu negócio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-card hover:shadow-2xl transition-all duration-300 group border border-gray-100">
              <div className="bg-blue-50 w-16 h-16 rounded-xl flex items-center justify-center text-corporate mb-6 group-hover:bg-corporate group-hover:text-white transition-colors">
                <FileText size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Contabilidade Digital</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Escrituração fiscal e contábil 100% digital. Esqueça a papelada e tenha seus balanços em tempo real.
              </p>
              <Link to="/contabilidade" className="text-corporate font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                Saiba mais <ArrowRight size={16} />
              </Link>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-card hover:shadow-2xl transition-all duration-300 group border border-gray-100">
              <div className="bg-green-50 w-16 h-16 rounded-xl flex items-center justify-center text-growth mb-6 group-hover:bg-growth group-hover:text-white transition-colors">
                <PieChart size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Gestão Financeira (BPO)</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Terceirize seu financeiro. Contas a pagar, receber, fluxo de caixa e relatórios de performance.
              </p>
              <Link to="/financeiro" className="text-growth font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                Saiba mais <ArrowRight size={16} />
              </Link>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-card hover:shadow-2xl transition-all duration-300 group border border-gray-100">
              <div className="bg-purple-50 w-16 h-16 rounded-xl flex items-center justify-center text-purple-600 mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                <Shield size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Planejamento Tributário</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Elisão fiscal lícita. Analisamos seu negócio para enquadrá-lo no regime de menor carga tributária.
              </p>
              <Link to="/tributario" className="text-purple-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                Saiba mais <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-corporate relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2032&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">Pronto para otimizar seus resultados?</h2>
          <p className="text-blue-100 text-lg mb-8">
            Agende uma consultoria gratuita de 30 minutos e descubra onde sua empresa está perdendo dinheiro.
          </p>
          <Link to="/contato" className="inline-block bg-white text-corporate hover:bg-gray-100 font-bold py-4 px-10 rounded-xl shadow-lg transition-transform transform hover:scale-105">
            Agendar Diagnóstico Gratuito
          </Link>
        </div>
      </section>
    </div>
  );
};
