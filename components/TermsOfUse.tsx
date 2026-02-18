import React from 'react';

const TermsOfUse: React.FC = () => {
    return (
        <main className="bg-primary text-white min-h-screen pt-32 pb-24">
            <div className="container mx-auto px-6 max-w-4xl">
                <h1 className="font-serif text-3xl md:text-4xl text-accent-gold font-bold mb-8 text-center">Termos de Uso</h1>

                <div className="space-y-6 text-gray-300 font-sans leading-relaxed text-lg">
                    <p>
                        Ao acessar ao site do Dr. Anderssen Gomes, você concorda em cumprir estes termos de serviço, todas as leis e regulamentos aplicáveis ​​e concorda que é responsável pelo cumprimento de todas as leis locais aplicáveis. Se você não concordar com algum desses termos, está proibido de usar ou acessar este site.
                    </p>

                    <h2 className="text-2xl font-serif text-white mt-8 mb-4">1. Uso de Licença</h2>
                    <p>
                        É concedida permissão para baixar temporariamente uma cópia dos materiais (informações ou software) no site Dr. Anderssen Gomes, apenas para visualização transitória pessoal e não comercial. Esta é a concessão de uma licença, não uma transferência de título e, sob esta licença, você não pode:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Modificar ou copiar os materiais;</li>
                        <li>Usar os materiais para qualquer finalidade comercial ou para exibição pública (comercial ou não comercial);</li>
                        <li>Tentar descompilar ou fazer engenharia reversa de qualquer software contido no site;</li>
                        <li>Remover quaisquer direitos autorais ou outras notações de propriedade dos materiais; ou</li>
                        <li>Transferir os materiais para outra pessoa ou 'espelhe' os materiais em qualquer outro servidor.</li>
                    </ul>

                    <h2 className="text-2xl font-serif text-white mt-8 mb-4">2. Isenção de Responsabilidade Médica</h2>
                    <p>
                        O conteúdo disponibilizado neste site tem fins puramente informativos e não substitui, em hipótese alguma, o aconselhamento médico profissional, diagnóstico ou tratamento. Sempre procure a orientação do Dr. Anderssen Gomes ou de outro profissional de saúde qualificado com qualquer dúvida que possa ter sobre uma condição médica.
                    </p>

                    <h2 className="text-2xl font-serif text-white mt-8 mb-4">3. Agendamento de Consultas</h2>
                    <p>
                        A solicitação de pré-análise ou o preenchimento de formulários no site não garante a reserva de horário imediata. A confirmação de agendamento está sujeita à disponibilidade da agenda do Dr. Anderssen Gomes e será realizada posteriormente pela equipe administrativa através dos canais de contato fornecidos (WhatsApp/Telefone).
                    </p>

                    <h2 className="text-2xl font-serif text-white mt-8 mb-4">4. Propriedade Intelectual</h2>
                    <p>
                        Todo o conteúdo publicado neste site, incluindo textos, imagens, logotipos, vídeos e design gráfico, é de propriedade exclusiva do Dr. Anderssen Gomes ou de seus licenciadores, sendo protegido pela legislação brasileira de direitos autorais e propriedade intelectual. O uso não autorizado de qualquer material pode violar leis de direitos autorais e marcas registradas.
                    </p>

                    <h2 className="text-2xl font-serif text-white mt-8 mb-4">5. Precisão dos Materiais</h2>
                    <p>
                        Os materiais exibidos no site do Dr. Anderssen Gomes podem incluir erros técnicos, tipográficos ou fotográficos. Não garantimos que qualquer material em seu site seja preciso, completo ou atual. Podemos fazer alterações nos materiais contidos em seu site a qualquer momento, sem aviso prévio. No entanto, não nos comprometemos a atualizar os materiais regularmente.
                    </p>

                    <h2 className="text-2xl font-serif text-white mt-8 mb-4">6. Lei Aplicável</h2>
                    <p>
                        Estes termos e condições são regidos e interpretados de acordo com as leis do Brasil e você se submete irrevogavelmente à jurisdição exclusiva dos tribunais naquele estado ou localidade.
                    </p>

                    <p className="mt-8 pt-8 border-t border-white/10 text-sm text-gray-400">
                        Última atualização: Fevereiro de 2026.
                    </p>
                </div>
            </div>
        </main>
    );
};

export default TermsOfUse;
