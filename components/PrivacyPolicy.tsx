import React from 'react';

const PrivacyPolicy: React.FC = () => {
    return (
        <main className="bg-primary text-white min-h-screen pt-32 pb-24">
            <div className="container mx-auto px-6 max-w-4xl">
                <h1 className="font-serif text-3xl md:text-4xl text-accent-gold font-bold mb-8 text-center">Política de Privacidade</h1>

                <div className="space-y-6 text-gray-300 font-sans leading-relaxed text-lg">
                    <p>
                        A sua privacidade é importante para nós. É política do Dr. Anderssen Gomes e da Clínica Royal Vision respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar no site Dr. Anderssen Gomes, e outros sites que possuímos e operamos.
                    </p>

                    <h2 className="text-2xl font-serif text-white mt-8 mb-4">1. Coleta de Dados</h2>
                    <p>
                        Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento. Também informamos por que estamos coletando e como será usado.
                    </p>
                    <p>
                        Os dados coletados através do nosso formulário de contato incluem: Nome Completo, Telefone/WhatsApp, Idade e Interesse (tipo de cirurgia/check-up). Esses dados são utilizados exclusivamente para o agendamento de consultas e pré-análise clínica.
                    </p>

                    <h2 className="text-2xl font-serif text-white mt-8 mb-4">2. Uso das Informações</h2>
                    <p>
                        Apenas retemos as informações coletadas pelo tempo necessário para fornecer o serviço solicitado. Quando armazenamos dados, protegemos dentro de meios comercialmente aceitáveis para evitar perdas e roubos, bem como acesso, divulgação, cópia, uso ou modificação não autorizados.
                    </p>
                    <p>
                        Não compartilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei.
                    </p>

                    <h2 className="text-2xl font-serif text-white mt-8 mb-4">3. LGPD (Lei Geral de Proteção de Dados)</h2>
                    <p>
                        Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você tem o direito de solicitar o acesso, a correção e a exclusão dos seus dados pessoais armazenados em nossos sistemas a qualquer momento. Para exercer esses direitos, entre em contato conosco através dos canais oficiais disponíveis neste site.
                    </p>

                    <h2 className="text-2xl font-serif text-white mt-8 mb-4">4. Cookies</h2>
                    <p>
                        O nosso site pode utilizar cookies para melhorar a experiência do usuário. Você é livre para recusar a nossa solicitação de informações pessoais, entendendo que talvez não possamos fornecer alguns dos serviços desejados.
                    </p>

                    <h2 className="text-2xl font-serif text-white mt-8 mb-4">5. Compromisso do Usuário</h2>
                    <p>
                        O usuário se compromete a fazer uso adequado dos conteúdos e da informação que o Dr. Anderssen Gomes oferece no site e com caráter enunciativo, mas não limitativo:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Não se envolver em atividades que sejam ilegais ou contrárias à boa fé a à ordem pública;</li>
                        <li>Não difundir propaganda ou conteúdo de natureza racista, xenofóbica, ou casas de apostas legais, pornografia ilegal, de apologia ao terrorismo ou contra os direitos humanos;</li>
                        <li>Não causar danos aos sistemas físicos (hardware) e lógicos (software) do Dr. Anderssen Gomes, de seus fornecedores ou terceiros.</li>
                    </ul>

                    <h2 className="text-2xl font-serif text-white mt-8 mb-4">6. Mais Informações</h2>
                    <p>
                        Esperamos que esteja esclarecido e, como mencionado anteriormente, se houver algo que você não tem certeza se precisa ou não, geralmente é mais seguro deixar os cookies ativados, caso interaja com um dos recursos que você usa em nosso site.
                    </p>
                    <p className="mt-8 pt-8 border-t border-white/10 text-sm text-gray-400">
                        Esta política é efetiva a partir de Fevereiro/2026.
                    </p>
                </div>
            </div>
        </main>
    );
};

export default PrivacyPolicy;
