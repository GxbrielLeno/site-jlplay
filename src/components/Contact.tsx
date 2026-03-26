import { MessageCircle, Mail, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#00050e] relative overflow-hidden">
      {/* Background FX - Mix de Ciano e Magenta */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-[#00ffff]/10 to-[#ff00ff]/10 blur-[150px] rounded-full -z-0"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black mb-6">
              <span className="text-white">Pronto para </span>
              <span className="bg-gradient-to-r from-[#ffd700] to-[#b8860b] bg-clip-text text-transparent">
                começar?
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-lg mx-auto border-t border-white/10 pt-6">
              Entre em contato e garanta seu acesso agora mesmo com suporte imediato.
            </p>
          </div>

          <div className="relative group">
            {/* Glow de borda animado no fundo */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#00ffff] to-[#ff00ff] rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            
            <div className="relative bg-[#111]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-16">
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
                <div className="text-center group/item">
                  <div className="w-16 h-16 mx-auto bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-5 group-hover/item:border-[#00ffff] transition-colors shadow-[0_0_15px_rgba(0,255,255,0)] group-hover/item:shadow-[0_0_15px_rgba(0,255,255,0.2)]">
                    <MessageCircle className="w-8 h-8 text-[#00ffff]" />
                  </div>
                  <h3 className="text-white font-bold mb-2">WhatsApp</h3>
                  <p className="text-gray-500 text-sm font-medium">Resposta em minutos</p>
                </div>

                <div className="text-center group/item">
                  <div className="w-16 h-16 mx-auto bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-5 group-hover/item:border-[#ff00ff] transition-colors shadow-[0_0_15px_rgba(255,0,255,0)] group-hover/item:shadow-[0_0_15px_rgba(255,0,255,0.2)]">
                    <Mail className="w-8 h-8 text-[#ff00ff]" />
                  </div>
                  <h3 className="text-white font-bold mb-2">E-mail</h3>
                  <p className="text-gray-500 text-sm font-medium">Suporte dedicado</p>
                </div>

                <div className="text-center group/item">
                  <div className="w-16 h-16 mx-auto bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-5 group-hover/item:border-[#ffd700] transition-colors shadow-[0_0_15px_rgba(255,215,0,0)] group-hover/item:shadow-[0_0_15px_rgba(255,215,0,0.2)]">
                    <Clock className="w-8 h-8 text-[#ffd700]" />
                  </div>
                  <h3 className="text-white font-bold mb-2">24/7</h3>
                  <p className="text-gray-500 text-sm font-medium">Sempre disponível</p>
                </div>
              </div>

              <div className="text-center">
                <button className="relative group/btn inline-flex items-center gap-4 px-12 py-6 bg-gradient-to-r from-[#00ffff] to-[#ff00ff] rounded-2xl text-[#00050e] font-black text-xl hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(0,255,255,0.3)] hover:shadow-[0_0_50px_rgba(255,0,255,0.5)] uppercase tracking-tighter">
                  <MessageCircle className="w-7 h-7 fill-[#00050e]" />
                  Fale no WhatsApp
                </button>

                <p className="text-gray-500 mt-8 text-sm italic">
                  Atendimento humanizado e rápido. Tire suas dúvidas antes de assinar!
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}