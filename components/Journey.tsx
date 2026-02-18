import React from 'react';
import { ClipboardList, Wand2, Star } from 'lucide-react';

const Journey: React.FC = () => {
  const steps = [
    {
      icon: ClipboardList,
      title: "1. Diagnóstico 3D",
      desc: "Realizamos uma bateria de exames de alta precisão para criar um mapa digital único do seu olho."
    },
    {
      icon: Wand2,
      title: "2. Transformação",
      desc: "O procedimento é rápido, indolor e realizado em nossa suíte cirúrgica equipada com tecnologia alemã."
    },
    {
      icon: Star,
      title: "3. Assessoria Premium",
      desc: "Você não está sozinho. Nossa equipe de concierge acompanha cada passo da sua recuperação."
    }
  ];

  return (
    <section className="py-24 bg-white" id="jornada">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-accent-gold font-bold uppercase tracking-widest text-sm mb-3">O Processo</h3>
          <h2 className="font-serif text-4xl text-primary font-medium">Sua Jornada VIP</h2>
        </div>

        <div className="relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-10 left-0 w-full h-0.5 bg-gray-100 z-0"></div>
          
          <div className="grid md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group bg-white pt-4">
                <div className="w-20 h-20 rounded-full bg-white border-2 border-accent-gold flex items-center justify-center shadow-lg mb-6 group-hover:bg-accent-gold transition-colors duration-300 z-10 relative">
                  <step.icon className="text-accent-gold w-8 h-8 group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-xl font-bold text-primary mb-3">{step.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed px-4">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;