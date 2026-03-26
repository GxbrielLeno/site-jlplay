import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Carlos Silva',
    role: 'Cliente há 8 meses',
    text: 'Melhor serviço de streaming que já usei! Qualidade impecável e nunca trava. Vale cada centavo!',
    rating: 5
  },
  {
    name: 'Marina Santos',
    role: 'Cliente há 1 ano',
    text: 'Cancelei todos os outros serviços. JL Play tem tudo que preciso em um só lugar. Suporte nota 10!',
    rating: 5
  },
  {
    name: 'Roberto Almeida',
    role: 'Cliente há 6 meses',
    text: 'Funciona perfeitamente na minha Smart TV. Qualidade 4K incrível e biblioteca gigantesca de conteúdo.',
    rating: 5
  },
  {
    name: 'Juliana Costa',
    role: 'Cliente há 3 meses',
    text: 'Estava cética no início, mas me surpreendi muito! Estabilidade perfeita e preço justo.',
    rating: 5
  },
  {
    name: 'Fernando Lima',
    role: 'Cliente há 1 ano',
    text: 'Uso no celular, TV e computador. Funciona perfeitamente em todos. Recomendo demais!',
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#00050e] relative overflow-hidden">
      {/* Luzes de Fundo (Ciano e Magenta) */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-[500px] h-[500px] bg-[#ff00ff]/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-20 left-10 w-[500px] h-[500px] bg-[#00ffff]/5 blur-[120px] rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            <span className="text-white font-bold">O que dizem </span>
            <span className="bg-gradient-to-r from-[#ffd700] to-[#b8860b] bg-clip-text text-transparent">
              nossos clientes
            </span>
          </h2>
          <p className="text-gray-400 text-lg border-b border-[#00ffff]/20 inline-block pb-2">
            Milhares de pessoas satisfeitas com JL Play
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group p-8 bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-3xl hover:border-[#ff00ff]/40 transition-all duration-500 hover:transform hover:-translate-y-2 relative overflow-hidden"
            >
              {/* Estrelas em Dourado */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#ffd700] fill-[#ffd700] drop-shadow-[0_0_8px_rgba(255,215,0,0.4)]" />
                ))}
              </div>

              <div className="relative mb-8">
                {/* Ícone de Aspas em Ciano sutil */}
                <Quote className="absolute -top-4 -left-4 w-10 h-10 text-[#00ffff]/10" />
                <p className="text-gray-300 relative z-10 italic leading-relaxed">
                  "{testimonial.text}"
                </p>
              </div>

              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-white/5">
                {/* Avatar com Gradiente Ciano/Magenta */}
                <div className="w-12 h-12 bg-gradient-to-br from-[#00ffff] to-[#ff00ff] rounded-2xl flex items-center justify-center p-[2px] rotate-3 group-hover:rotate-0 transition-transform duration-500">
                  <div className="w-full h-full bg-[#00050e] rounded-[14px] flex items-center justify-center">
                    <span className="text-white font-black text-lg">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-white font-bold group-hover:text-[#ffd700] transition-colors">
                    {testimonial.name}
                  </p>
                  <p className="text-gray-500 text-xs font-medium uppercase tracking-widest">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}