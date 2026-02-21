import React from 'react';
import { Aperture, Flower2, Eye, ScanEye, ArrowRight, ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/Hero.png"
          alt="Medical abstract background"
          fetchPriority="high"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 z-10 relative mt-10 md:mt-0">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-accent-gold text-xs font-semibold tracking-wider uppercase mb-6 backdrop-blur-sm animate-fade-in-up">
            Excelência em Cirurgia Refrativa
          </span>
          <h2 className="font-serif text-5xl md:text-7xl text-white font-medium leading-tight mb-6 drop-shadow-lg">
            Sua vida, <br />
            <i className="font-serif italic text-accent-gold">sem molduras.</i>
          </h2>
          <p className="text-lg md:text-xl text-gray-200 font-light max-w-2xl mx-auto leading-relaxed">
            Experimente a liberdade visual através de tecnologia de precisão e um atendimento desenhado para o seu conforto absoluto.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {/* Card 1 */}
          <div className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-all duration-500 cursor-pointer overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity">
              <Aperture className="text-white w-16 h-16" strokeWidth={1} />
            </div>
            <h3 className="font-serif text-2xl text-white mb-2">Miopia & Astigmatismo</h3>
            <p className="text-gray-300 text-sm mb-6 font-light">
              Correção com Laser Personalizado para quem busca independência dos óculos e lentes de contato.
            </p>
            <a href="#form-contato" className="flex items-center text-accent-gold text-sm font-semibold uppercase tracking-wide group-hover:translate-x-2 transition-transform">
              Saiba mais <ArrowRight className="w-4 h-4 ml-1" />
            </a>
          </div>

          {/* Card 2 */}
          <div className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-all duration-500 cursor-pointer overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity">
              <Flower2 className="text-white w-16 h-16" strokeWidth={1} />
            </div>
            <h3 className="font-serif text-2xl text-white mb-2">Troca de Cristalino & Presbiopia</h3>
            <p className="text-gray-300 text-sm mb-6 font-light">
              Restaure sua visão e qualidade de vida com lentes intraoculares premium de alta tecnologia.
            </p>
            <a href="#form-contato" className="flex items-center text-accent-gold text-sm font-semibold uppercase tracking-wide group-hover:translate-x-2 transition-transform">
              Saiba mais <ArrowRight className="w-4 h-4 ml-1" />
            </a>
          </div>

          {/* Card 3 */}
          <div className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-all duration-500 cursor-pointer overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity">
              <Eye className="text-white w-16 h-16" strokeWidth={1} />
            </div>
            <h3 className="font-serif text-2xl text-white mb-2">Catarata</h3>
            <p className="text-gray-300 text-sm mb-6 font-light">
              Cirurgia segura e precisa para restaurar a transparência do cristalino e recuperar a nitidez visual.
            </p>
            <a href="#form-contato" className="flex items-center text-accent-gold text-sm font-semibold uppercase tracking-wide group-hover:translate-x-2 transition-transform">
              Saiba mais <ArrowRight className="w-4 h-4 ml-1" />
            </a>
          </div>

          {/* Card 4 */}
          <div className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-all duration-500 cursor-pointer overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity">
              <ScanEye className="text-white w-16 h-16" strokeWidth={1} />
            </div>
            <h3 className="font-serif text-2xl text-white mb-2">Hipermetropia</h3>
            <p className="text-gray-300 text-sm mb-6 font-light">
              Corrija a dificuldade de enxergar de perto com tratamentos modernos e personalizados para cada caso.
            </p>
            <a href="#form-contato" className="flex items-center text-accent-gold text-sm font-semibold uppercase tracking-wide group-hover:translate-x-2 transition-transform">
              Saiba mais <ArrowRight className="w-4 h-4 ml-1" />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-white/50 w-8 h-8" />
      </div>
    </section>
  );
};

export default Hero;