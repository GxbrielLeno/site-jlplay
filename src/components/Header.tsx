import { Tv2 } from 'lucide-react';

export default function Header() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    // Alterado para um fundo quase preto com borda magenta sutil
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#00050e]/90 backdrop-blur-md border-b border-[#ff00ff]/20">
      <nav className="container mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Logo Container */}
        <div className="flex items-center">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="relative transition-transform hover:scale-105 group"
          >
            <img 
              src="https://i.ibb.co/Q3cGnHGt/logojanainaretangulo.png" 
              alt="JL Play Logo" 
              className="h-12 w-auto object-contain relative z-10"
            />
            {/* Efeito de brilho atrás da logo alternando entre ciano e magenta */}
            <div className="absolute inset-0 blur-2xl bg-[#00ffff]/10 group-hover:bg-[#ff00ff]/20 transition-colors duration-500 -z-10"></div>
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => scrollToSection('benefits')} 
            className="text-gray-300 hover:text-[#ffd700] transition-colors font-medium"
          >
            Benefícios
          </button>
          <button 
            onClick={() => scrollToSection('plans')} 
            className="text-gray-300 hover:text-[#ffd700] transition-colors font-medium"
          >
            Planos
          </button>
          <button 
            onClick={() => scrollToSection('faq')} 
            className="text-gray-300 hover:text-[#ffd700] transition-colors font-medium"
          >
            FAQ
          </button>
          
          {/* Botão Assinar: Gradiente Ciano para Magenta */}
          <button
            onClick={() => scrollToSection('contact')}
            className="px-6 py-2 bg-gradient-to-r from-[#00ffff] to-[#ff00ff] rounded-full text-[#ffffff] font-bold hover:shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:scale-105 transition-all duration-300"
          >
            Assinar Agora
          </button>
        </div>
      </nav>
    </header>
  );
}