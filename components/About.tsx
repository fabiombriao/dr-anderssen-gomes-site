import React from 'react';
import { Medal } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section className="py-24 bg-background-light" id="sobre">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div className="relative max-w-sm mx-auto lg:mx-0 w-full group">
            <div className="relative aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-accent-gold/30">
              <img
                src="/foto-dr-anderssen.jpg"
                alt="Dr. Anderssen Gomes"
                className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-0 right-0 text-center px-4">
                <p className="text-white font-signature text-5xl drop-shadow-lg">Dr. Anderssen Gomes</p>
              </div>
            </div>
            <div className="absolute -z-10 top-6 -right-6 w-full h-full border border-accent-gold rounded-2xl hidden md:block"></div>
          </div>

          <div className="space-y-8">
            <div className="inline-block border-l-4 border-accent-gold pl-4">
              <h4 className="text-accent-gold font-bold uppercase tracking-widest text-sm mb-2">Sobre o Especialista</h4>
              <h2 className="font-serif text-4xl lg:text-5xl text-primary font-medium leading-tight mb-2">Mente Acadêmica. <br />Mãos de Cirurgião.</h2>
              <p className="text-accent-gold font-serif italic text-xl">Professor Coordenador da disciplina de Oftalmologia na UCPel</p>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed font-light">
              Com uma trajetória marcada pela excelência acadêmica e prática clínica rigorosa, o Dr. Anderssen Gomes combina a precisão técnica da microcirurgia com um olhar humano e acolhedor. Formado pela Universidade Católica de Pelotas (UCPel), especializou-se no renomado Hospital Padre Bento No Hospital Padre Bento , em São Paulo. E aprofundou seu conhecimento no mundo das cirurgias de correção de grau, realizou a Fellowship em Cirurgia Refrativa e também em cirurgia de Catarata.
            </p>

            <ul className="space-y-4">
              {[
                "Membro Titular do Conselho Brasileiro de Oftalmologia (CBO)",
                "Especialista em Catarata e Cirurgia Refrativa",
                "Professor Acadêmico."
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-4 group">
                  <span className="w-10 h-10 rounded-full bg-accent-gold/10 flex items-center justify-center text-accent-gold group-hover:bg-accent-gold group-hover:text-white transition-colors duration-300">
                    <Medal className="w-5 h-5" />
                  </span>
                  <span className="text-gray-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;