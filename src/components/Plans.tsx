import { Check, Star } from 'lucide-react';

const plans = [
  {
    name: 'Mensal',
    price: '29,90',
    period: '/mês',
    description: 'Ideal para testar',
    features: [
      'Acesso ilimitado',
      'Qualidade HD/4K',
      'Suporte 24/7',
      '1 dispositivos simultâneos',
      'Sem fidelidade'
    ],
    popular: false
  },
  {
    name: 'Trimestral',
    price: '89,00',
    period: '/Três Meses',
    description: 'Melhor custo-benefício',
    features: [
      'Acesso ilimitado',
      'Qualidade HD/4K',
      'Suporte prioritário',
      '3 dispositivos simultâneos',
      'Economia de 25%',
      'Bônus exclusivos'
    ],
    popular: true
  },
  {
    name: 'Anual',
    price: '350,90',
    period: '/Ano',
    description: 'Máxima economia',
    features: [
      'Acesso ilimitado',
      'Qualidade HD/4K',
      'Suporte VIP',
      '5 dispositivos simultâneos',
      'Economia de 38%',
      'Conteúdo exclusivo',
      '1 mês grátis'
    ],
    popular: false
  }
];

export default function Plans() {
  return (
    <section id="plans" className="py-24 bg-[#00050e] relative overflow-hidden">
      {/* Background Glows decorativos */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00ffff]/5 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#ff00ff]/5 blur-[120px] rounded-full"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Escolha seu </span>
            <span className="bg-gradient-to-r from-[#ffd700] to-[#b8860b] bg-clip-text text-transparent">
              plano ideal
            </span>
          </h2>
          <p className="text-gray-400 text-lg">Preços justos para você aproveitar o melhor do entretenimento</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-3xl backdrop-blur-md transition-all duration-500 hover:transform hover:-translate-y-3 ${
                plan.popular
                  ? 'bg-white/[0.05] border-2 border-[#ff00ff] shadow-[0_0_30px_rgba(255,0,255,0.15)]'
                  : 'bg-white/[0.02] border border-white/10 hover:border-[#00ffff]/50'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                  <div className="flex items-center gap-1 px-4 py-1 bg-gradient-to-r from-[#ffd700] to-[#b8860b] rounded-full shadow-lg">
                    <Star className="w-4 h-4 text-[#00050e] fill-[#00050e]" />
                    <span className="text-xs font-black text-[#00050e]">MAIS VENDIDO</span>
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-[#ffd700]'}`}>
                  {plan.name}
                </h3>
                <p className="text-gray-400 text-sm mb-6 uppercase tracking-widest">{plan.description}</p>

                <div className="mb-6 flex items-baseline justify-center gap-1">
                  <span className="text-gray-400 text-xl font-medium">R$</span>
                  <span className="text-6xl font-black text-white">{plan.price.split(',')[0]}</span>
                  <div className="text-left">
                    <span className="text-white text-xl font-bold">,{plan.price.split(',')[1]}</span>
                    <span className="block text-gray-500 text-xs leading-none">{plan.period}</span>
                  </div>
                </div>
              </div>

              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 group/item">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                      plan.popular ? 'bg-[#ff00ff]/20' : 'bg-[#00ffff]/20'
                    }`}>
                      <Check className={`w-3 h-3 ${plan.popular ? 'text-[#ff00ff]' : 'text-[#00ffff]'}`} />
                    </div>
                    <span className="text-gray-300 text-sm group-hover/item:text-white transition-colors">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-xl font-black text-sm uppercase tracking-tighter transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-[#00ffff] to-[#ff00ff] text-[#00050e] hover:shadow-[0_0_25px_rgba(0,255,255,0.4)] hover:scale-[1.02]'
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
                }`}
              >
                Assinar Agora
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}