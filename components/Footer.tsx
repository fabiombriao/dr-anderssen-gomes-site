import React from 'react';
import { Phone, BadgeCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { trackLead } from '../lib/tracking';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white pt-24 pb-12 rounded-t-[3rem] mt-12 relative overflow-hidden" id="contato">
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <img
                  src="/Logo Dr Anderssen.png"
                  alt="Dr. Anderssen Gomes - Oftalmologista"
                  className="h-48 w-auto object-contain brightness-0 invert"
                />
              </div>
              <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                Dê o primeiro passo para uma vida sem limitações. Nossa equipe entrará em contato para uma pré-análise do seu caso.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-accent-gold">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-white">Telefone</h5>
                  <p className="text-gray-400 text-sm">(53) 9 9952-9707</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-accent-gold">
                  <BadgeCheck className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-white">CRM</h5>
                  <p className="text-gray-400 text-sm">39878</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-accent-gold">
                  <BadgeCheck className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-white">RQE</h5>
                  <p className="text-gray-400 text-sm">39726</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            <h3 className="text-primary font-serif text-2xl font-bold mb-6">Solicitar Pré-Análise</h3>
            <form id="form-contato" className="space-y-4" onSubmit={(e) => {
              e.preventDefault();
              const nameInput = document.getElementById('name') as HTMLInputElement;
              const phoneInput = document.getElementById('phone') as HTMLInputElement;
              const ageInput = document.getElementById('age') as HTMLInputElement;
              const interestSelect = document.getElementById('interest') as HTMLSelectElement;

              const name = nameInput.value;
              const phone = phoneInput.value;
              const age = ageInput.value;

              if (!name || !phone || !age || !interestSelect.value) {
                alert("Por favor, preencha todos os campos.");
                return;
              }

              const interest = interestSelect.options[interestSelect.selectedIndex].text;
              const message = `Olá! Me chamo ${name}, tenho ${age} anos e tenho interesse em ${interest}.`;
              const encodedMessage = encodeURIComponent(message);

              trackLead({ name, phone, age, interest });

              window.open(`https://wa.me/5553999062207?text=${encodedMessage}`, '_blank');
            }}>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="relative">
                  <input
                    type="text"
                    id="name"
                    className="peer w-full h-12 border-b-2 border-gray-200 text-gray-900 focus:outline-none focus:border-primary placeholder-transparent bg-transparent"
                    placeholder="Nome"
                  />
                  <label htmlFor="name" className="absolute left-0 -top-3.5 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-primary peer-focus:text-sm">
                    Nome Completo
                  </label>
                </div>
                <div className="relative">
                  <input
                    type="tel"
                    id="phone"
                    className="peer w-full h-12 border-b-2 border-gray-200 text-gray-900 focus:outline-none focus:border-primary placeholder-transparent bg-transparent"
                    placeholder="Telefone"
                  />
                  <label htmlFor="phone" className="absolute left-0 -top-3.5 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-primary peer-focus:text-sm">
                    Telefone / WhatsApp
                  </label>
                </div>
              </div>

              <div className="relative pt-2">
                <input
                  type="number"
                  id="age"
                  className="peer w-full h-12 border-b-2 border-gray-200 text-gray-900 focus:outline-none focus:border-primary placeholder-transparent bg-transparent"
                  placeholder="Idade"
                />
                <label htmlFor="age" className="absolute left-0 -top-1.5 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-5 peer-focus:-top-1.5 peer-focus:text-primary peer-focus:text-sm">
                  Idade
                </label>
              </div>

              <div className="relative pt-2">
                <select
                  id="interest"
                  className="w-full h-12 border-b-2 border-gray-200 text-gray-900 focus:outline-none focus:border-primary bg-transparent py-2"
                  defaultValue=""
                >
                  <option value="" disabled>Tenho interesse em...</option>
                  <option value="miopia">Cirurgia de Miopia/Astigmatismo</option>
                  <option value="catarata">Cirurgia de Catarata</option>
                  <option value="checkup">Check-up Geral</option>
                  <option value="hipermetropia">Hipermetropia</option>
                  <option value="troca_de_cristalino">Troca de Cristalino</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full mt-6 bg-accent-gold hover:bg-[#b8962e] text-white font-bold py-4 rounded-xl shadow-lg transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Solicitar Contato VIP
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-xs text-center text-gray-400 mt-4">Seus dados estão protegidos. Entraremos em contato em até 2h úteis.</p>
            </form>
          </div>

        </div>

        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; 2025 Dr. Anderssen Gomes. CRM 39878. Todos os direitos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link to="/politicas-de-privacidade" className="hover:text-white transition-colors">Políticas de Privacidade</Link>
            <Link to="/termos-de-uso" className="hover:text-white transition-colors">Termos de uso</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;