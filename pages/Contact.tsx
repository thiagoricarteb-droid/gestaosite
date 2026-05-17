import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-white">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info */}
          <div className="space-y-8">
             <div>
                <h1 className="text-4xl font-display font-bold text-corporate mb-4">Vamos conversar?</h1>
                <p className="text-xl text-gray-600">
                  Nossa equipe de especialistas está pronta para analisar o cenário da sua empresa e propor as melhores soluções.
                </p>
             </div>

             <div className="space-y-6">
               <div className="flex items-start gap-4 p-6 bg-gray-50 rounded-2xl border border-gray-100">
                 <div className="bg-white p-3 rounded-full shadow-sm text-growth">
                   <Phone size={24} />
                 </div>
                 <div>
                   <h3 className="font-bold text-gray-900">Telefone & WhatsApp</h3>
                   <p className="text-gray-600 mt-1">(11) 99999-9999</p>
                   <p className="text-sm text-gray-500 mt-1">Segunda a Sexta, 8h às 18h</p>
                 </div>
               </div>

               <div className="flex items-start gap-4 p-6 bg-gray-50 rounded-2xl border border-gray-100">
                 <div className="bg-white p-3 rounded-full shadow-sm text-growth">
                   <Mail size={24} />
                 </div>
                 <div>
                   <h3 className="font-bold text-gray-900">E-mail</h3>
                   <p className="text-gray-600 mt-1">contato@fincon.com.br</p>
                   <p className="text-sm text-gray-500 mt-1">Resposta em até 24h úteis</p>
                 </div>
               </div>

               <div className="flex items-start gap-4 p-6 bg-gray-50 rounded-2xl border border-gray-100">
                 <div className="bg-white p-3 rounded-full shadow-sm text-growth">
                   <MapPin size={24} />
                 </div>
                 <div>
                   <h3 className="font-bold text-gray-900">Escritório</h3>
                   <p className="text-gray-600 mt-1">Av. Paulista, 1500 - 12º Andar</p>
                   <p className="text-gray-600">Bela Vista - São Paulo/SP</p>
                 </div>
               </div>
             </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-3xl shadow-card p-8 md:p-10 border border-gray-100 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-corporate/5 rounded-bl-full -mr-10 -mt-10"></div>
             
             <h2 className="text-2xl font-bold text-gray-900 mb-6">Envie uma mensagem</h2>
             <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Mensagem enviada com sucesso!'); }}>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="space-y-2">
                   <label className="text-sm font-semibold text-gray-700">Nome</label>
                   <input type="text" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-corporate focus:bg-white focus:border-transparent transition-all outline-none" placeholder="Seu nome" />
                 </div>
                 <div className="space-y-2">
                   <label className="text-sm font-semibold text-gray-700">Empresa</label>
                   <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-corporate focus:bg-white focus:border-transparent transition-all outline-none" placeholder="Nome da empresa" />
                 </div>
               </div>
               
               <div className="space-y-2">
                 <label className="text-sm font-semibold text-gray-700">E-mail</label>
                 <input type="email" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-corporate focus:bg-white focus:border-transparent transition-all outline-none" placeholder="seu@email.com" />
               </div>

               <div className="space-y-2">
                 <label className="text-sm font-semibold text-gray-700">Assunto</label>
                 <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-corporate focus:bg-white focus:border-transparent transition-all outline-none">
                   <option>Orçamento de Contabilidade</option>
                   <option>Consultoria Financeira</option>
                   <option>Abertura de Empresa</option>
                   <option>Outros</option>
                 </select>
               </div>

               <div className="space-y-2">
                 <label className="text-sm font-semibold text-gray-700">Mensagem</label>
                 <textarea required rows={4} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-corporate focus:bg-white focus:border-transparent transition-all outline-none" placeholder="Como podemos ajudar?" />
               </div>

               <button type="submit" className="w-full bg-corporate hover:bg-corporate-dark text-white font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2">
                 Enviar Mensagem <Send size={18} />
               </button>
             </form>
          </div>
        </div>
       </div>
    </div>
  );
};
