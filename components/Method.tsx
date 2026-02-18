import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';

const Method: React.FC = () => {
  return (
    <section className="py-24 bg-white" id="metodo">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="lg:w-1/2 space-y-8">
            <div className="inline-block border-l-4 border-accent-gold pl-4">
              <h4 className="text-accent-gold font-bold uppercase tracking-widest text-sm mb-2">Nossa Filosofia</h4>
              <h2 className="font-serif text-4xl lg:text-5xl text-primary font-medium leading-tight">Método Visão Livre</h2>
            </div>
            
            <p className="text-gray-600 text-lg leading-relaxed font-light">
              Acreditamos que a oftalmologia de alto nível vai muito além da cirurgia. O <strong className="text-primary font-semibold">Método Visão Livre</strong> é uma abordagem holística que integra diagnóstico de ultra-precisão, planejamento cirúrgico personalizado e um acompanhamento pós-operatório VIP.
            </p>

            <ul className="space-y-4 mt-6">
              {[
                { title: "Diagnóstico 3D", desc: "Mapeamento completo da córnea e estruturas oculares." },
                { title: "Tecnologia Femtosegundo", desc: "Precisão micron para recuperação acelerada." },
                { title: "Concierge Médico", desc: "Assessoria completa durante toda a sua jornada." }
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle className="text-accent-gold shrink-0 mt-1 w-6 h-6" />
                  <div>
                    <h5 className="text-primary font-bold">{item.title}</h5>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <a href="#contato" className="inline-flex items-center text-primary font-bold border-b-2 border-accent-gold pb-1 hover:text-accent-gold transition-colors">
                Conheça o Dr. Anderssen
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCj4KuqyG9H_QbCpl2iVPjCWV-6-vbYK9PDeVu2R_X_oQ-UTasUYR4NW4fxpLUn2Y7fxjfbysIiVke4SYEJeLCDSKetx-YD_461B7MHP5cl4BU4NToA7ct4hhBqsfP-ijcZ5sggu5O0B8XxmsPStHjLGqDNv4gUlBx3knaPw7MEb2I_vMeds7m2MuGrDWuF6Djpyi-kSHt3FPHFWKUZX42ImCiaoalhhbTQUbVvXleBHem1Cq6kwQsVK-vWfsSeep4SBN-HwwRMz_41" 
                alt="Happy older patient" 
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur shadow-lg rounded-lg p-4 max-w-xs border-l-4 border-accent-gold">
                <p className="text-primary font-serif italic text-lg">"Redescobri cores que eu nem sabia que existiam."</p>
                <p className="text-gray-500 text-xs mt-2 uppercase tracking-wide font-bold">- Roberto M., Paciente de Catarata</p>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent-gold/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-10"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Method;