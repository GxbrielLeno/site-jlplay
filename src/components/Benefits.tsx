import { Film, Zap, Headphones, Monitor, Gauge, Shield } from "lucide-react";

const benefits = [
  {
    icon: Film,
    title: "Catálogo Completo",
    description: "Filmes, séries e conteúdos atualizados constantemente em um só lugar.",
  },
  {
    icon: Gauge,
    title: "Alta Qualidade",
    description: "Transmissão em HD e 4K com ajuste automático para sua internet.",
  },
  {
    icon: Zap,
    title: "Sem Travamentos",
    description: "Sistema otimizado para rodar liso, sem interrupções.",
  },
  {
    icon: Headphones,
    title: "Suporte Rápido",
    description: "Atendimento direto sempre que você precisar.",
  },
  {
    icon: Monitor,
    title: "Multiplataforma",
    description: "Assista no celular, TV, tablet ou computador.",
  },
  {
    icon: Shield,
    title: "Estável e Confiável",
    description: "Alta disponibilidade pra você não perder nada.",
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="bg-[#00050e] py-24 relative overflow-hidden">
      {/* Detalhe de fundo para não ficar chapado */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#ff00ff]/5 blur-[120px] rounded-full -z-0"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* HEADER */}
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Tudo que você precisa em </span>
            <span className="bg-gradient-to-r from-[#ffd700] to-[#b8860b] bg-clip-text text-transparent">
              um só lugar
            </span>
          </h2>

          <p className="text-gray-400 text-lg max-w-xl mx-auto border-t border-[#00ffff]/20 pt-6">
            Simples, rápido e direto. Sem complicação.
          </p>
        </div>

        {/* GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="group p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-[#ff00ff]/50 transition-all duration-500 hover:-translate-y-2 backdrop-blur-sm relative overflow-hidden"
              >
                {/* Efeito de luz no hover dentro do card */}
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-[#00ffff]/10 blur-3xl group-hover:bg-[#ff00ff]/20 transition-colors duration-500"></div>

                <div className="mb-6 relative">
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-white/10 to-transparent border border-white/10 group-hover:border-[#00ffff]/50 transition-colors shadow-[0_0_15px_rgba(0,255,255,0)] group-hover:shadow-[0_0_15px_rgba(0,255,255,0.2)]">
                    <Icon className="w-6 h-6 text-[#00ffff] group-hover:text-white transition-colors" />
                  </div>
                </div>

                <h3 className="text-[#ffd700] font-bold text-xl mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-200 transition-colors">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}