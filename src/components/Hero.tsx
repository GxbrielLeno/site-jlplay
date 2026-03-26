import { Play, Sparkles, MapPin, Search } from 'lucide-react';
import Image from 'next/image'; // Remova se não estiver usando Next.js

// Interface para o seu componente, se estiver usando TypeScript
interface HeroProps {
  heroImageUrl: string; // URL da sua imagem de referência
}

// Para manter o tipo de ícone do Lucide e evitar erros se não tiver os tipos instalados
type LucideIcon = React.ComponentType<React.SVGProps<SVGSVGElement>>;

export default function Hero() {
  const scrollToPlans = () => {
    const element = document.getElementById('plans');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  // Funções para renderizar ícones com segurança
  const renderIcon = (Icon: LucideIcon, className: string) => {
    try {
      return <Icon className={className} />;
    } catch (e) {
      console.error("Erro ao renderizar ícone:", e);
      return null;
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* 1. FUNDO ESCURO: Base azul-marinho profundo */}
      <div className="absolute inset-0 bg-[#00050e]"></div>

      {/* 2. ATMOSFERA NEON: Mantendo os glows difusos */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Glow Esquerdo (Ciano) - mais suave */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#00ffff]/10 rounded-full blur-3xl animate-pulse"></div>
        {/* Glow Direito (Magenta) - mais intenso */}
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#ff00ff]/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 z-10 text-center">


        {/* 4. TÍTULO PRINCIPAL: O Melhor do Entretenimento */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="bg-gradient-to-r from-[#ffd700] via-[#ffd700] to-[#b8860b] bg-clip-text text-transparent">
            O melhor do entretenimento
          </span>
          <br />
          <span className="text-white">em um só lugar</span>
        </h1>

        {/* 5. DESCRIÇÃO: Texto em cinza neutro */}
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
          Filmes, séries, esportes e muito mais, tudo com qualidade e estabilidade.
        </p>

        {/* 6. BOTÕES DE AÇÃO: */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {/* Botão Primário (Ciano com Degradê para Magenta) */}
          <button
            onClick={scrollToPlans}
            className="group px-8 py-4 bg-gradient-to-r from-[#00ffff] to-[#ff00ff] rounded-full text-[#00050e] font-bold text-lg hover:shadow-2xl hover:shadow-[#00ffff]/30 transition-all duration-300 flex items-center justify-center gap-2 relative overflow-hidden"
          >
            {renderIcon(Play, "w-5 h-5 fill-[#00050e]")}
            Testar Agora
            {/* Efeito de brilho ao passar o mouse */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#00ffff] to-[#ff00ff] opacity-0 group-hover:opacity-20 blur-xl transition-opacity"></div>
          </button>

          {/* Botão Secundário (Transparente com Borda Magenta e texto dourado) */}
          <button
            onClick={scrollToPlans}
            className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-[#ff00ff]/30 rounded-full text-white font-bold text-lg hover:bg-[#ff00ff]/10 transition-all duration-300 flex items-center justify-center gap-2"
          >
            Ver Planos
          </button>
        </div>
      </div>
    </section>
  );
}