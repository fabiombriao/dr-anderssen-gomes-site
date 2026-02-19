import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const testimonialsData = [
  {
    image: "/senhora1.jfif",
    tag: "Miopia Laser",
    quote: "A sensação de acordar e enxergar o relógio é indescritível.",
    name: "Dilamar Nunes",
    age: "28 anos"
  },
  {
    image: "/@helenalimasr.jfif",
    tag: "Astigmatismo",
    quote: "Estou enxergando tudo como se nunca tivesse precisado de óculos. Qualidade de vida!",
    name: "Helena Ramos",
    age: "32 anos"
  },
  {
    image: "/@pedrogomes_.jfif",
    tag: "7 graus de miopia",
    quote: "Mudou completamente minha qualidade de vida e não estou mais dependente de óculos.",
    name: "Pedro Gomes",
    age: "32 anos"
  },
  {
    image: "/senhora2.jfif",
    tag: "Presbiopia",
    quote: "A leitura voltou a ser um prazer, não um esforço.",
    name: "Dona Leda",
    age: "61 anos"
  }
];

const Testimonials: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 340;
      scrollRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 bg-white overflow-hidden" id="depoimentos">
      <div className="container mx-auto px-6 mb-12 flex justify-between items-end">
        <div>
          <h3 className="text-accent-gold font-bold uppercase tracking-widest text-sm mb-2">Transformações Reais</h3>
          <h2 className="font-serif text-4xl text-primary font-medium">Histórias de quem vê o mundo novo</h2>
        </div>
        <div className="hidden md:flex gap-2">
          <button onClick={() => scroll('left')} className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:bg-white hover:shadow-md transition-all">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button onClick={() => scroll('right')} className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:bg-primary/90 transition-all">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="pl-6 md:pl-[max(1.5rem,calc((100vw-1280px)/2+1.5rem))] overflow-x-auto hide-scroll pb-10 flex gap-6 snap-x"
      >
        {testimonialsData.map((item, idx) => (
          <div key={idx} className="snap-start shrink-0 w-[280px] md:w-[320px] relative aspect-[3/4] rounded-xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-xl transition-all">
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              decoding="async"
              width="320"
              height="427"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <div className="mb-3">
                <span className="inline-block px-2 py-1 bg-accent-gold text-[10px] font-bold uppercase tracking-wider rounded text-white">{item.tag}</span>
              </div>
              <p className="font-serif italic text-lg leading-snug mb-3">"{item.quote}"</p>
              <p className="text-xs font-bold uppercase tracking-wider opacity-80">{item.name}, {item.age}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;