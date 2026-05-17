import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Instagram, Facebook, Mail, Phone, MapPin, ShieldCheck, CheckCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-corporate text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <h2 className="text-2xl font-display font-bold">
              Fincon<span className="text-growth">Consultoria</span>
            </h2>
            <p className="text-blue-100 text-sm leading-relaxed">
              Há 15 anos transformando números em estratégias de crescimento. Soluções contábeis e financeiras para seu negócio prosperar com segurança.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="bg-white/10 hover:bg-growth p-2 rounded-full transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="bg-white/10 hover:bg-growth p-2 rounded-full transition-colors"><Instagram size={20} /></a>
              <a href="#" className="bg-white/10 hover:bg-growth p-2 rounded-full transition-colors"><Facebook size={20} /></a>
            </div>
            <div className="flex flex-wrap gap-2 pt-4">
              <span className="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full text-xs"><CheckCircle size={12} /> CRC Ativo</span>
              <span className="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full text-xs"><ShieldCheck size={12} /> LGPD Ready</span>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6 border-b border-white/20 pb-2 inline-block">Serviços</h3>
            <ul className="space-y-3 text-blue-100">
              <li><Link to="/contabilidade" className="hover:text-white hover:underline transition-all">Contabilidade Empresarial</Link></li>
              <li><Link to="/financeiro" className="hover:text-white hover:underline transition-all">Gestão Financeira (BPO)</Link></li>
              <li><Link to="/tributario" className="hover:text-white hover:underline transition-all">Planejamento Tributário</Link></li>
              <li><Link to="/servicos" className="hover:text-white hover:underline transition-all">Abertura de Empresas</Link></li>
              <li><Link to="/servicos" className="hover:text-white hover:underline transition-all">Consultoria para MEI</Link></li>
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6 border-b border-white/20 pb-2 inline-block">Institucional</h3>
            <ul className="space-y-3 text-blue-100">
              <li><Link to="/sobre" className="hover:text-white hover:underline transition-all">Sobre Nós</Link></li>
              <li><Link to="/sobre" className="hover:text-white hover:underline transition-all">Nossa Equipe</Link></li>
              <li><Link to="/contato" className="hover:text-white hover:underline transition-all">Trabalhe Conosco</Link></li>
              <li><Link to="/contato" className="hover:text-white hover:underline transition-all">Política de Privacidade</Link></li>
              <li><Link to="/simulacao" className="hover:text-white hover:underline transition-all font-semibold text-growth-light">Simulador de Economia</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6 border-b border-white/20 pb-2 inline-block">Contato</h3>
            <ul className="space-y-4 text-blue-100">
              <li className="flex items-start gap-3">
                <MapPin className="shrink-0 mt-1 text-growth" size={18} />
                <span>Av. Paulista, 1500 - 12º Andar<br/>Bela Vista, São Paulo - SP</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="shrink-0 text-growth" size={18} />
                <span>(11) 3255-0000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="shrink-0 text-growth" size={18} />
                <span>contato@fincon.com.br</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm text-blue-200">
          <p>© 2025 Fincon Consultoria. Todos os direitos reservados.</p>
          <div className="mt-2 flex items-center justify-center gap-2 text-xs opacity-70">
            <ShieldCheck size={12} /> Site 100% Seguro · Desenvolvido com Tecnologia React
          </div>
        </div>
      </div>
    </footer>
  );
};
