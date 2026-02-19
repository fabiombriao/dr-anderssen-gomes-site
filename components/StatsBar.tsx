import React from 'react';
import { ShieldCheck, GraduationCap, Eye, Award } from 'lucide-react';

const StatsBar: React.FC = () => {
  const stats = [
    { icon: ShieldCheck, label: "Membro do Conselho Brasileiro de Oftalmologia" },
    { icon: GraduationCap, label: "Fellowship em Cirurgia Refrativa e Catarata" },
    { icon: Eye, label: "+5000 Procedimentos" },
    { icon: Award, label: "Tecnologia Alemã" },
  ];

  return (
    <section className="bg-primary py-12 border-t border-white/5 relative z-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-80">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center gap-2 group hover:opacity-100 transition-opacity">
              <stat.icon className="text-accent-gold w-10 h-10 mb-1" strokeWidth={1.5} />
              <span className="text-white text-xs font-bold uppercase tracking-widest">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBar;