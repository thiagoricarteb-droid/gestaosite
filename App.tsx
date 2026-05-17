import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ChatWidget } from './components/ChatWidget';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { Contact } from './pages/Contact';
import { Simulation } from './pages/Simulation';

// Simple placeholder components for specific services (can be expanded later)
const PlaceholderPage: React.FC<{ title: string; content: string }> = ({ title, content }) => (
  <div className="pt-32 pb-20 max-w-4xl mx-auto px-4">
    <h1 className="text-4xl font-display font-bold text-corporate mb-6">{title}</h1>
    <div className="prose prose-lg text-gray-600">
      <p>{content}</p>
      <p className="mt-4">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </p>
      <ul className="mt-6 list-disc pl-5 space-y-2">
        <li>Análise detalhada de documentação</li>
        <li>Conformidade com a legislação vigente</li>
        <li>Relatórios gerenciais mensais</li>
        <li>Atendimento personalizado por especialistas</li>
      </ul>
    </div>
  </div>
);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/servicos" element={<Services />} />
            <Route path="/contato" element={<Contact />} />
            <Route path="/simulacao" element={<Simulation />} />
            <Route path="/sobre" element={<PlaceholderPage title="Sobre a Fincon" content="Fundada em 2010, a Fincon Consultoria nasceu com o propósito de oferecer soluções contábeis e financeiras de alta qualidade para empresas de todos os portes. Nossa missão é gerar valor e segurança para nossos clientes através de uma contabilidade consultiva e proativa." />} />
            <Route path="/contabilidade" element={<PlaceholderPage title="Contabilidade Empresarial" content="Nossa contabilidade vai além do cumprimento de obrigações fiscais. Entregamos uma visão clara da saúde financeira da sua empresa, permitindo que você tome decisões baseadas em dados concretos." />} />
            <Route path="/financeiro" element={<PlaceholderPage title="Gestão Financeira (BPO)" content="Terceirize as rotinas financeiras da sua empresa e foque no seu core business. Cuidamos do contas a pagar, receber, conciliação bancária e emissão de notas fiscais com total segurança e transparência." />} />
            <Route path="/tributario" element={<PlaceholderPage title="Planejamento Tributário" content="Pagamento de impostos é uma das maiores despesas das empresas brasileiras. Realizamos um estudo profundo da sua operação para encontrar o regime tributário mais econômico dentro da legalidade." />} />
          </Routes>
        </main>
        <ChatWidget />
        <div className="fixed bottom-6 right-24 z-40">
           <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="bg-[#25D366] hover:bg-[#20ba5a] text-white p-4 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center">
             <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
           </a>
        </div>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
