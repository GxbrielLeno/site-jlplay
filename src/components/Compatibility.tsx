import { Smartphone, Tv, Monitor, Tablet, Laptop, Cast } from 'lucide-react';

const devices = [
  { icon: Tv, name: 'Smart TV' },
  { icon: Smartphone, name: 'Android' },
  { icon: Tablet, name: 'iOS' },
  { icon: Cast, name: 'TV Box' },
  { icon: Monitor, name: 'PC' },
  { icon: Laptop, name: 'Notebook' }
];

export default function Compatibility() {
  return (
    <section className="py-24 bg-[#00050e] relative overflow-hidden">
      {/* Luz de fundo difusa (Magenta) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#ff00ff]/5 blur-[120px] rounded-full"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            <span className="text-white">Compatível com </span>
            <span className="bg-gradient-to-r from-[#ffd700] to-[#b8860b] bg-clip-text text-transparent">
              todos os dispositivos
            </span>
          </h2>
          <p className="text-gray-400 text-lg border-b border-[#00ffff]/20 inline-block pb-2">Assista onde e quando quiser</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
          {devices.map((device, index) => (
            <div
              key={index}
              className="group p-8 bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-3xl hover:border-[#ff00ff]/50 transition-all duration-500 hover:transform hover:-translate-y-3 text-center relative overflow-hidden"
            >
              {/* Brilho interno no hover */}
              <div className="absolute inset-0 bg-[#00ffff]/0 group-hover:bg-[#00ffff]/5 transition-colors duration-500"></div>

              <div className="w-16 h-16 mx-auto bg-[#111] border border-white/10 rounded-2xl flex items-center justify-center mb-6 group-hover:shadow-[0_0_20px_rgba(0,255,255,0.2)] group-hover:border-[#00ffff]/50 transition-all duration-500">
                <device.icon className="w-8 h-8 text-[#00ffff] group-hover:text-white transition-colors duration-300" />
              </div>
              
              <p className="text-gray-300 font-bold tracking-tight group-hover:text-[#ffd700] transition-colors">
                {device.name}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="inline-block p-[1px] rounded-full bg-gradient-to-r from-transparent via-[#00ffff]/30 to-transparent w-full max-w-2xl mb-6"></div>
          <p className="text-gray-500 text-lg italic">
            E muito mais! Funciona em qualquer dispositivo com acesso à internet.
          </p>
        </div>
      </div>
    </section>
  );
}