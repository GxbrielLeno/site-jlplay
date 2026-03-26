import { CreditCard, Mail, Play } from 'lucide-react';

const steps = [
  {
    icon: CreditCard,
    number: '01',
    title: 'Escolha seu plano',
    description: 'Selecione o plano que melhor se encaixa no seu perfil'
  },
  {
    icon: Mail,
    number: '02',
    title: 'Receba acesso',
    description: 'Dados de login enviados instantaneamente no WhatsApp'
  },
  {
    icon: Play,
    number: '03',
    title: 'Comece a assistir',
    description: 'Aproveite todo o conteúdo em qualquer dispositivo'
  }
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-[#00050e] relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#00ffff]/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#ff00ff]/5 blur-[120px] rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            <span className="text-white">Como </span>
            <span className="bg-gradient-to-r from-[#ffd700] to-[#b8860b] bg-clip-text text-transparent">
              funciona?
            </span>
          </h2>
          <p className="text-gray-400 text-lg border-b border-[#00ffff]/20 inline-block pb-2">
            Simples, rápido e descomplicado
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative text-center group">
              
              {/* Linha conectora entre os passos (Desktop) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[60%] w-full h-[2px] bg-gradient-to-r from-[#00ffff]/40 via-[#ff00ff]/20 to-transparent z-0"></div>
              )}

              <div className="relative inline-block mb-8 z-10">
                {/* Moldura do Ícone Neon */}
                <div className="w-32 h-32 bg-[#111] border-2 border-white/10 rounded-3xl flex items-center justify-center group-hover:border-[#ff00ff] group-hover:shadow-[0_0_30px_rgba(255,0,255,0.3)] transition-all duration-500 group-hover:-rotate-3 group-hover:scale-110 relative overflow-hidden">
                  
                  {/* Glow interno no hover */}
                  <div className="absolute inset-0 bg-[#00ffff]/0 group-hover:bg-[#00ffff]/5 transition-colors"></div>
                  
                  <step.icon className="w-14 h-14 text-[#00ffff] group-hover:text-white transition-colors duration-300" strokeWidth={1.2} />
                </div>

                {/* Badge do Número em Dourado */}
                <div className="absolute -top-3 -right-3 w-12 h-12 bg-gradient-to-br from-[#ffd700] to-[#b8860b] rounded-full flex items-center justify-center font-black text-[#00050e] text-lg shadow-xl border-2 border-[#00050e]">
                  {step.number}
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#ffd700] transition-colors">
                {step.title}
              </h3>
              
              <p className="text-gray-400 leading-relaxed max-w-[280px] mx-auto group-hover:text-gray-200 transition-colors">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}