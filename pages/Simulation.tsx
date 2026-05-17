import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { Calculator, ArrowRight, TrendingDown } from 'lucide-react';
import { CalculationType, SimulationResult } from '../types';

export const Simulation: React.FC = () => {
  const [formData, setFormData] = useState({
    revenue: 50000,
    employees: 2,
    sector: 'servicos',
    currentRegime: CalculationType.SIMPLE
  });
  
  const [result, setResult] = useState<SimulationResult | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simplistic Logic for Demo Purposes
    const { revenue } = formData;
    let currentTaxRate = 0;
    
    // Mock rates
    if (formData.currentRegime === CalculationType.SIMPLE) currentTaxRate = 0.10; // 10% avg
    if (formData.currentRegime === CalculationType.PRESUMED) currentTaxRate = 0.1633; // ~16.33%
    if (formData.currentRegime === CalculationType.REAL) currentTaxRate = 0.24; // High

    const currentTax = revenue * currentTaxRate;
    
    // "Fincon Optimization" usually saves ~20% of tax bill in simulations
    const optimizedTax = currentTax * 0.80;
    const savings = currentTax - optimizedTax;

    setResult({
      currentTax,
      optimizedTax,
      savings,
      monthlySavings: savings
    });
  };

  const chartData = result ? [
    { name: 'Cenário Atual', value: result.currentTax },
    { name: 'Com Fincon', value: result.optimizedTax },
  ] : [];

  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-white rounded-xl shadow-sm mb-4 text-growth">
            <Calculator size={32} />
          </div>
          <h1 className="text-4xl font-display font-bold text-gray-900 mb-4">Simulador de Economia Tributária</h1>
          <p className="text-lg text-gray-600">
            Descubra quanto sua empresa pode economizar anualmente com o planejamento tributário correto.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <div className="bg-white rounded-2xl shadow-card p-8 border border-gray-100">
            <form onSubmit={calculate} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Faturamento Mensal Médio (R$)</label>
                <input 
                  type="number" 
                  value={formData.revenue}
                  onChange={(e) => setFormData({...formData, revenue: Number(e.target.value)})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-corporate focus:border-transparent outline-none transition-all"
                  placeholder="Ex: 50000"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Regime Atual</label>
                  <select 
                    value={formData.currentRegime}
                    onChange={(e) => setFormData({...formData, currentRegime: e.target.value as CalculationType})}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-corporate focus:border-transparent outline-none bg-white"
                  >
                    <option value={CalculationType.SIMPLE}>Simples Nacional</option>
                    <option value={CalculationType.PRESUMED}>Lucro Presumido</option>
                    <option value={CalculationType.REAL}>Lucro Real</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Setor</label>
                  <select 
                    value={formData.sector}
                    onChange={(e) => setFormData({...formData, sector: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-corporate focus:border-transparent outline-none bg-white"
                  >
                    <option value="servicos">Serviços</option>
                    <option value="comercio">Comércio</option>
                    <option value="industria">Indústria</option>
                  </select>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-corporate hover:bg-corporate-dark text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-corporate/20 flex items-center justify-center gap-2"
              >
                Calcular Economia <ArrowRight size={20} />
              </button>
            </form>
          </div>

          {/* Results */}
          <div>
            {result ? (
              <div className="space-y-6 animate-fade-in-up">
                <div className="bg-white rounded-2xl shadow-card p-8 border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <TrendingDown className="text-growth" /> Resultado da Análise
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="p-4 bg-red-50 rounded-xl">
                      <p className="text-sm text-red-600 font-medium mb-1">Imposto Atual (Est.)</p>
                      <p className="text-2xl font-bold text-red-700">R$ {result.currentTax.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                      <p className="text-sm text-green-600 font-medium mb-1">Com Fincon (Est.)</p>
                      <p className="text-2xl font-bold text-green-700">R$ {result.optimizedTax.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</p>
                    </div>
                  </div>

                  <div className="bg-corporate text-white p-6 rounded-xl mb-8 relative overflow-hidden">
                    <div className="relative z-10">
                      <p className="text-blue-200 text-sm font-medium uppercase tracking-wider mb-1">Economia Mensal Estimada</p>
                      <p className="text-4xl font-bold">R$ {result.savings.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</p>
                      <p className="text-sm text-blue-100 mt-2">Isso representa <span className="font-bold text-white">R$ {(result.savings * 12).toLocaleString('pt-BR', {minimumFractionDigits: 2})}</span> ao ano!</p>
                    </div>
                    <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                  </div>

                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" tick={{fill: '#6b7280'}} axisLine={false} tickLine={false} />
                        <YAxis tick={{fill: '#6b7280'}} axisLine={false} tickLine={false} tickFormatter={(value) => `R$${value/1000}k`} />
                        <Tooltip 
                          formatter={(value: number) => [`R$ ${value.toLocaleString('pt-BR')}`, 'Valor']}
                          contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'}}
                        />
                        <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={60}>
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? '#ef4444' : '#00A86B'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex gap-3 text-sm text-yellow-800">
                  <div className="shrink-0 pt-0.5 font-bold">⚠️</div>
                  <p>
                    Esta é uma simulação preliminar baseada em alíquotas médias. Para um diagnóstico preciso, <a href="/contato" className="underline font-bold hover:text-yellow-900">fale com nossos consultores</a>.
                  </p>
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center text-gray-400">
                <div>
                  <Calculator size={48} className="mx-auto mb-4 opacity-50" />
                  <p className="text-lg">Preencha os dados ao lado para visualizar seu potencial de economia.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
