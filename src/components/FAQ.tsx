import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Funciona em qualquer dispositivo?',
    answer: 'Sim! JL Play é compatível com Smart TVs, smartphones (Android e iOS), tablets, computadores, notebooks e TV Box. Você pode assistir em qualquer dispositivo com acesso à internet.'
  },
  {
    question: 'Tem período de teste?',
    answer: 'Sim! Oferecemos teste grátis.'
  },
  {
    question: 'Precisa de antena ou instalação?',
    answer: 'Não! É tudo online. Você só precisa de uma conexão com a internet. Recebe os dados de acesso por e-mail e já pode começar a assistir imediatamente.'
  },
  {
    question: 'Como recebo acesso?',
    answer: 'Após a confirmação do pagamento, você recebe instantaneamente os dados de acesso. O processo é 100% prático e rápido.'
  },
  {
    question: 'Posso assistir em vários dispositivos ao mesmo tempo?',
    answer: 'Sim! Dependendo do plano escolhido, você pode assistir em 3, 5 ou até 7 dispositivos simultaneamente.'
  },
  {
    question: 'A qualidade é boa mesmo?',
    answer: 'Sim! Oferecemos conteúdo em HD, Full HD e 4K. A qualidade depende da sua conexão de internet. Recomendamos mínimo de 10 Mbps para HD.'
  },
  {
    question: 'Posso cancelar quando quiser?',
    answer: 'Sim! Não há fidelidade. Você pode cancelar a qualquer momento sem taxas ou multas.'
  },
  {
    question: 'Tem suporte técnico?',
    answer: 'Sim! Nossa equipe está disponível para ajudar você via WhatsApp. Suporte rápido e eficiente sempre que precisar.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-[#00050e] relative overflow-hidden">
      {/* Glows de fundo para profundidade */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#00ffff]/5 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#ff00ff]/5 blur-[100px] rounded-full"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            <span className="text-white">Perguntas </span>
            <span className="bg-gradient-to-r from-[#ffd700] to-[#b8860b] bg-clip-text text-transparent">
              Frequentes
            </span>
          </h2>
          <p className="text-gray-400 text-lg border-b border-[#ff00ff]/20 inline-block pb-2">
            Tire suas dúvidas antes de assinar
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <div
                key={index}
                className={`transition-all duration-500 rounded-2xl border ${
                  isOpen 
                    ? 'bg-white/[0.05] border-[#ff00ff]/40 shadow-[0_0_20px_rgba(255,0,255,0.05)]' 
                    : 'bg-white/[0.02] border-white/10 hover:border-[#00ffff]/30'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-6 flex items-center justify-between text-left group"
                >
                  <h3 className={`text-lg font-bold transition-colors duration-300 ${
                    isOpen ? 'text-[#ffd700]' : 'text-gray-200 group-hover:text-white'
                  }`}>
                    {faq.question}
                  </h3>
                  <div className={`p-1 rounded-lg transition-all duration-300 ${
                    isOpen ? 'bg-[#ff00ff]/20 rotate-180' : 'bg-white/5'
                  }`}>
                    <ChevronDown
                      className={`w-5 h-5 transition-colors ${
                        isOpen ? 'text-[#ff00ff]' : 'text-[#00ffff]'
                      }`}
                    />
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-6 pt-2">
                    <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-4"></div>
                    <p className="text-gray-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action Final no FAQ */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 mb-4">Ainda tem alguma dúvida?</p>
          <button className="text-[#00ffff] font-bold hover:text-[#ff00ff] transition-colors flex items-center gap-2 mx-auto">
            Fale com nosso suporte no WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
}