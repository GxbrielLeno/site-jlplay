import { Tv2, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-purple-500/20 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                JL Play
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              A melhor plataforma de entretenimento digital do Brasil.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Plataforma</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#benefits" className="hover:text-purple-400 transition-colors">Benefícios</a></li>
              <li><a href="#plans" className="hover:text-purple-400 transition-colors">Planos</a></li>
              <li><a href="#faq" className="hover:text-purple-400 transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Suporte</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#contact" className="hover:text-purple-400 transition-colors">Contato</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Central de Ajuda</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">WhatsApp</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Redes Sociais</h4>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-all">
                <Facebook className="w-5 h-5 text-gray-400 hover:text-white" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-all">
                <Instagram className="w-5 h-5 text-gray-400 hover:text-white" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-all">
                <Twitter className="w-5 h-5 text-gray-400 hover:text-white" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-purple-500/20 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2026 JL Play. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
