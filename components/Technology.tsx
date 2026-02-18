import React from 'react';
import { Microscope, Activity, ScanEye } from 'lucide-react';

const Technology: React.FC = () => {
  const techs = [
    {
      icon: Microscope,
      title: "Laser de Femtossegundo",
      desc: "Revolucionamos a cirurgia ocular com tecnologia 100% a laser. Sem lâminas, proporcionando uma precisão microscópica e uma recuperação visual significativamente mais rápida e segura."
    },
    {
      icon: Activity,
      title: "Lentes Intraoculares Premium",
      desc: "Utilizamos as lentes trifocais e edof mais modernas do mercado global. Projetadas para corrigir catarata, presbiopia e astigmatismo simultaneamente, devolvendo o foco em todas as distâncias."
    },
    {
      icon: ScanEye,
      title: "Mapeamento Digital 3D",
      desc: "Capturamos a \"impressão digital\" única do seu olho através de tomografia de coerência óptica. Este nível de detalhe permite planejar cirurgias 100% personalizadas para a sua anatomia."
    }
  ];

  return (
    <section className="py-24 bg-background-light relative" id="tecnologia">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h3 className="text-accent-gold font-bold uppercase tracking-widest text-sm mb-3">Inovação</h3>
          <h2 className="font-serif text-4xl text-primary font-medium mb-6">Tecnologia de Precisão</h2>
          <p className="text-gray-600 font-body font-light text-lg">
            Investimos constantemente nos equipamentos mais avançados do mundo para garantir que seus olhos recebam o tratamento de padrão internacional que merecem.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {techs.map((tech, idx) => (
            <div key={idx} className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
              <div className="w-14 h-14 rounded-lg bg-accent-gold/10 flex items-center justify-center mb-6 group-hover:bg-accent-gold transition-colors duration-300">
                <tech.icon className="text-accent-gold w-8 h-8 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">{tech.title}</h3>
              <p className="text-gray-500 font-body text-sm leading-relaxed">
                {tech.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technology;