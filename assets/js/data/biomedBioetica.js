export const biomedBioetica = {
    title: "Bioética",
    theme: "purple",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="mx-auto mb-4"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    summary: "Princípios éticos que norteiam as ciências da vida, o atendimento em saúde e as pesquisas científicas.",
    cards: [
        {
            id: 1,
            title: "Os 4 Princípios da Bioética",
            tip: "O Principialismo (Beauchamp e Childress).",
            description: "O modelo principialista é a base da bioética moderna. Ele estabelece quatro pilares para guiar condutas profissionais e tomada de decisão em questões morais na área da saúde.",
            topics: ["Autonomia e Beneficência", "Não-Maleficência", "Justiça"],
            topicsDetails: [
                { title: "Autonomia", content: "<p>O direito do paciente de decidir sobre sua própria vida e corpo, incluindo aceitar ou recusar tratamentos, desde que esteja devidamente informado.</p>" },
                { title: "Beneficência e Não-Maleficência", content: "<p>Beneficência: a obrigação ética de agir para o máximo benefício do paciente. Não-maleficência: o dever intencional de <i>não causar dano</i> (<i>primum non nocere</i>).</p>" },
                { title: "Justiça", content: "<p>A garantia de distribuição justa, equitativa e universal dos recursos de saúde, tratando casos iguais de forma igual e casos desiguais conforme sua necessidade.</p>" }
            ],
            question: "A recusa de um paciente Testemunha de Jeová consciente em receber transfusão de sangue reflete qual princípio bioético?",
            answer: "O princípio da Autonomia. É o direito e a liberdade do indivíduo capaz de governar-se e de decidir sobre intervenções em seu próprio corpo, mesmo que isso acarrete risco à sua vida, baseado em suas crenças e valores (Ref: Constituição e Código de Ética).",
            details: {
                subtitle: "// Referências essenciais:",
                points: ["Beauchamp, T. L., & Childress, J. F. (Princípios de Ética Biomédica).", "Código de Ética Médica e do Profissional Biomédico."]
            }
        },
        {
            id: 2,
            title: "Consentimento Livre e Esclarecido",
            tip: "A transparência antes da ação (TCLE).",
            description: "Documento e processo mediante o qual o paciente ou sujeito de pesquisa é informado de todos os riscos, benefícios e procedimentos de forma clara, podendo concordar ou não sem coerção.",
            topics: ["Elementos do TCLE", "Vulnerabilidade", "Revogabilidade"],
            topicsDetails: [
                { title: "Elementos do TCLE", content: "<p>Deve conter linguagem perfeitamente acessível ao leigo, descrevendo objetivos da pesquisa/tratamento, riscos, desconfortos, benefícios esperados e garantias de assistência.</p>" },
                { title: "Vulnerabilidade", content: "<p>Crianças, pessoas com deficiências mentais severas e indígenas requerem, dependendo do caso, o <i>Termo de Assentimento</i> ou o consentimento dos responsáveis legais.</p>" },
                { title: "Revogabilidade", content: "<p>O consentimento não é um contrato definitivo. O paciente pode retirar o seu consentimento a qualquer fase da pesquisa ou tratamento sem penalidades ou prejuízo de seu cuidado.</p>" }
            ],
            question: "Um paciente pode desistir de participar de um ensaio clínico de uma nova vacina após ter assinado o TCLE?",
            answer: "Sim, absolutamente. O TCLE possui caráter de livre revogabilidade. O sujeito de pesquisa pode retirar o consentimento a qualquer momento, e a equipe deve assegurar que não haverá nenhum tipo de sanção ou perda do cuidado médico geral por essa atitude.",
            details: {
                subtitle: "// Legislação Fundamental:",
                points: ["Resolução CNS 466/2012 (O grande marco ético na pesquisa no Brasil)."]
            }
        },
        {
            id: 3,
            title: "Pesquisa em Seres Humanos (CEP e CONEP)",
            tip: "O rigoroso guardião da moralidade científica.",
            description: "No Brasil, qualquer pesquisa que envolva seres humanos de forma direta ou indireta (ex: análise de dados) precisa passar pelo crivo do Sistema CEP/CONEP.",
            topics: ["O Sistema CEP", "A Função do CONEP", "Plataforma Brasil"],
            topicsDetails: [
                { title: "CEP (Comitê de Ética em Pesquisa)", content: "<p>Colegiado interdisciplinar em instituições de saúde/ensino. Sua missão é defender os interesses dos sujeitos da pesquisa em sua integridade e dignidade e para contribuir no desenvolvimento da pesquisa dentro de padrões éticos.</p>" },
                { title: "CONEP", content: "<p>A Comissão Nacional de Ética em Pesquisa é a instância máxima ligada ao Ministério da Saúde (CNS). Analisa projetos especiais de alto risco: genética humana, novos fármacos do exterior, populações indígenas, etc.</p>" },
                { title: "Plataforma Brasil", content: "<p>O sistema nacional unificado onde todos os projetos devem ser submetidos de forma eletrônica para avaliação e acompanhamento por parte dos comitês.</p>" }
            ],
            question: "Quem se responsabiliza no caso de um participante de pesquisa biomédica sofrer um dano biológico grave e imprevisível?",
            answer: "De acordo com a Resolução CNS 466/12, o pesquisador, o patrocinador e a instituição assumem a responsabilidade de prestar assistência imediata e integral, além de garantirem direito à indenização justa do dano.",
            details: {
                subtitle: "// Como cai na prova:",
                points: ["Saber que a missão primária do CEP é proteger o <i>sujeito</i> da pesquisa, não a instituição ou a ciência."]
            }
        },
        {
            id: 4,
            title: "Direitos dos Pacientes",
            tip: "Do paternalismo médico à parceria ética.",
            description: "A relação profissional/paciente no século XXI deixou de ser patriarcal (o profissional decide) para ser uma relação de aconselhamento, com respeito profundo à dignidade.",
            topics: ["Sigilo", "Veracidade", "Prontuário Único"],
            topicsDetails: [
                { title: "Sigilo e Privacidade", content: "<p>Informações de saúde são dados ultrassensíveis. O repasse de informações de exames e diagnósticos sem autorização legal ou grave risco à vida é quebra de sigilo ético e infração penal.</p>" },
                { title: "Veracidade", content: "<p>É imperativo que resultados de exames ou prognósticos clínicos sejam apresentados ao paciente sem falsas esperanças e sem atenuar o quadro caso o paciente não os queira. A informação verdadeira é parte vital.</p>" },
                { title: "Prontuário Médico", content: "<p>Embora armazenado na instituição, as informações presentes do prontuário PERTENCEM estritamente ao paciente, que pode requerer acesso integral a qualquer momento.</p>" }
            ],
            question: "O biomédico chefe de laboratório pode revelar o diagnóstico de HIV positivo de um paciente adulto ao seu empregador se a empresa requisitar?",
            answer: "Não. Fazer isso configura quebra gravíssima do sigilo profissional, uma vez que o paciente adulto e autônomo é o exclusivo proprietário dessa informação sigilosa (alvo de proteção constitucional de intimidade).",
            details: {
                subtitle: "// Limites legais do sigilo:",
                points: ["Pode ser quebrado apenas: Por dever legal (como Notificação Compulsória de Doenças à Vigilância).", "Por ordem judicial direta.", "Para evitar risco letal iminente a terceiros."]
            }
        },
        {
            id: 5,
            title: "Aborto e o Início da Vida",
            tip: "O conflito entre a mãe e o feto.",
            description: "O status do embrião/feto versus o direito reprodutivo da mulher constituem alguns dos embates mais profundos na ética da reprodução humana.",
            topics: ["Critérios Éticos", "Legislação Brasileira", "Anencefalia"],
            topicsDetails: [
                { title: "O debate do 'início'", content: "<p>Geneticistas defendem o início da vida na fecundação, neurologistas ponderam a partir do início da atividade cerebral. Tais visões influenciam posturas em relação à reprodução assistida.</p>" },
                { title: "O Código Penal", content: "<p>Garantias de excludente de ilicitude no Brasil para a interrupção no caso de (1) risco imediato à vida da mãe ou (2) gravidez resultante de estupro.</p>" },
                { title: "Decisão do STF", content: "<p>Incluiu na legislação, nos anos 2010, o caso de fetos anencéfalos, onde não há viabilidade vital extrauterina, autorizando judicialmente o aborto terapêutico sem ser crime.</p>" }
            ],
            question: "Segundo a lei brasileira, profissionais da saúde são formalmente obrigados a realizar aborto nos casos previstos em lei se isso ferir sua própria consciência?",
            answer: "Não. Os Conselhos asseguram ao profissional da saúde o princípio da 'Objeção de Consciência'. Se a ação violar seus preceitos éticos/religiosos pessoais, ele pode se recusar a executar, desde que garanta o encaminhamento para outro profissional a fim de não configurar 'omissão de socorro' se houver risco.",
            details: {
                subtitle: "// Como cai na prova:",
                points: ["Saber exatamente as 3 condições válidas e legais para o aborto ético/terapêutico no Brasil.", "Compreender a Objeção de Consciência."]
            }
        },
        {
            id: 6,
            title: "Eutanásia e Distanásia",
            tip: "O debate ético sobre o fim da vida.",
            description: "Estudo das posturas diante do paciente terminal (que não responde mais e cursa para morte inevitável), visando resguardar a dignidade do paciente nas escolhas do 'bom morrer'.",
            topics: ["Eutanásia", "Distanásia", "Ortotanásia"],
            topicsDetails: [
                { title: "Eutanásia", content: "<p>Ato de provocar ou acelerar o fim da vida de um paciente (por dor incapacitante ou no quadro terminal). É considerada infração ética e homicídio no Brasil!</p>" },
                { title: "Distanásia", content: "<p>O oposto da eutanásia. Consiste na prolongação artificial e irracional da morte através de tecnologias excessivas que só trazem sofrimento sem viabilidade de cura (Obstinação terapêutica).</p>" },
                { title: "Ortotanásia", content: "<p>A atitude corretíssima. Permite a ocorrência natural da morte do paciente, focando os cuidados estritos no controle da dor e do conforto em seu tempo certo (Cuidados Paliativos).</p>" }
            ],
            question: "Um médico desliga os aparelhos que mantêm a ventilação de um paciente sem qualquer esperança e com falência de órgãos, visando evitar mais sofrimento e estresse ao doente. Essa postura é chamada ética ou infração e de que tipo?",
            answer: "Trata-se de Ortotanásia (desde que acompanhada dos Cuidados Paliativos). A Ortotanásia é eticamente respaldada pelo CFM. É muito diferente da Eutanásia (injetar algo mortal ativamente), sendo aqui a remoção do excesso artificial (Distanásia) para a morte natural fluir sem dor.",
            details: {
                subtitle: "// Conceitoa chave:",
                points: ["Morte Encefálica: é, clinicamente e juridicamente a 'Morte' definitiva. Única forma de iniciar protocolo legal de doação de órgãos do corpo 'ainda batendo' por auxilio das máquinas."]
            }
        },
        {
            id: 7,
            title: "Pesquisas com Animais (CEUA)",
            tip: "Os 3 R's: Replacement, Reduction, Refinement.",
            description: "Normatiza e disciplina a utilização de animais vivos em experimentos laboratoriais, exigindo profunda justificativa e mitigação estrita do seu sofrimento.",
            topics: ["Norma Arouca", "Os Princípios dos 3Rs", "Exigências Comitê"],
            topicsDetails: [
                { title: "Lei Arouca (Lei 11.794)", content: "<p>Normatiza todo o uso de animais destinados a atividades de ensino e experimentação científica no Brasil, exigindo certificação biológica controlada pelo CONCEA.</p>" },
                { title: "Os 3 R's Internacionais", content: "<p><b>Replacement</b> (Substituição: se puder usar <i>in vitro</i> ou chips computacionais, deve usar). <b>Reduction</b> (Redução para limite mínimo amostral com base estatística). <b>Refinement</b> (Refinamento da técnica para minimizar analgesia, estresse ou angústia).</p>" },
                { title: "CEUA", content: "<p>Comissão de Ética no Uso de Animais. Assim como os humanos têm o CEP, projetos com cobaias têm que ser despachados no CEUA para análise rigorosa das sedações e destinação cadavérica.</p>" }
            ],
            question: "Na bioética laboratorial o que quer dizer a diretriz de 'Refinamento' em estudos com cães ou ratos?",
            answer: "O Refinamento assegura que sejam adotadas, nos laboratórios e biotérios, as metodologias e técnicas (alojamento, eutanásia pacífica, analgesia intraoperatória) que proporcionem o mínimo possível de sofrimento emocional ou dano físico à consciência animal.",
            details: {
                subtitle: "// O que saber na prova:",
                points: ["Maus tratos (falta de analgesia, curare sem sedativo) geram sanções penais diretas contra o bioterista/biomédico."]
            }
        },
        {
            id: 8,
            title: "Engenharia Genética e Clonagem",
            tip: "Brincando de Deus: limites na técnica de edição.",
            description: "Questões ligadas à biotecnologia com impacto na espécie: CRISPR, manipulações reprodutivas e células-tronco, e os perigos do controle populacional.",
            topics: ["Clonagem", "Células-Tronco", "Terapia Gênica"],
            topicsDetails: [
                { title: "Clonagem Humana", content: "<p>A Lei de Biossegurança no Brasil aprova experimentos limitados com células. Entretanto, proíbe EXPLICITAMENTE qualquer tipo de clonagem humana baseada em replicação natural do indivíduo (clonagem reprodutiva, visando bebês) na terra e lei pátria.</p>" },
                { title: "Células-Tronco", content: "<p>É permitido no Brasil (após o polêmico julgamento no STF de 2008) a pesquisa usando as chamadas células-tronco embrionárias derivadas (feitas nas clínicas de fertilização <i>in vitro</i> sob consentimento) quando destinadas ao lixo porque se tornaram 'inviáveis/congeladas a mais de 3 anos'.</p>" },
                { title: "Terapia Gênica vs Eugênia", content: "<p>Bioeticistas apoiam veementemente terapia gênica germinativa em patologias incuráveis (Corrigir sofrimento severo), mas repudiam com asco qualquer tipo de modelagem puramente de embelezamento/super-capacidade do DNA humano (Prática da Eugenia, criar seres 'perfeitos').</p>" }
            ],
            question: "As proibições constitucionais éticas à Engenharia Genética tentam evitar a todo custo uma violação conceitual de qual princípio que culminou na tragédia do nazismo na 2º Guerra?",
            answer: "O projeto de Eugenia. A Eugenia pressupõe o racismo biológico em tentar classificar o DNA das classes humanas e 'podar' embriões fracos, visando uma 'raça humana perfeita e superdotada'. A edição puramente estética vai contra os Direitos e Dignidade da vida e variabilidade evolutivas do ser.",
            details: {
                subtitle: "// Princípios de limitação:",
                points: ["As patentes industriais nunca podem englobar a vida humana natural como sua propriedade privada."]
            }
        },
        {
            id: 9,
            title: "Ética Profissional do Biomédico",
            tip: "O Código de Ética (Resolução CFBM).",
            description: "Constitui o documento normatizador sobre multas, o que fazer em erros de laboratório e como interagir publicamente na profissão com exames, pacientes e anúncios nas mídias.",
            topics: ["Publicidade", "Erro Diagnóstico", "Imparcialidade"],
            topicsDetails: [
                { title: "Soberania Diagnóstica", content: "<p>O Biomédico é o perito absoluto do laboratório. Somente sua assinatura valida laudos patológicos na área clínica e molecular após testes rigorosos.</p>" },
                { title: "A Publicidade", content: "<p>Pelo código de ética, é vedado usar propagandas prometendo ou encorajando a busca de cura com métodos imprecisos (charlatanismo). É proibido se vincular as marcas/exames milagrosos prometendo isenção de erros nas mídias.</p>" },
                { title: "Ocorrência de Erros", content: "<p>Uma vez que for identificado um procedimento errôneo de liberação de sangue trocado num hemocentro ou doença grave errada; é DEVER ocultado de lealdade o laboratório buscar proativamente reparar com urgência o resultado com a instituição clínica ou autoridade de notificação.</p>" }
            ],
            question: "Pode o biomédico expor, para fins de publicidade em seu Instagram, uma amostra fotográfica que torne possível e fácil identificar o rosto do cadáver da autópsia/lâmina do próprio paciente acometido por patologia?",
            answer: "De forma alguma!! O CFBM proíbe estritamente usar os exames e restos anatomopatológicos de seus pacientes caso isso denigra, vaze, exponha dados privativos, constranja ou ridicularize suas naturezas, sem qualquer TCLE (Termo de Consentimento), constituindo grave vazamento e banimento passível ao registro do profissional.",
            details: {
                subtitle: "// Deveres intrínsecos:",
                points: ["Exercer a profissão com honra, dignidade, baseando num forte zelo aos materiais humanos testados (Eles não são apenas números nas cubetas)."]
            }
        },
        {
            id: 10,
            title: "Comitês Bioéticos Hospitalares",
            tip: "Para quando o juramento precisa de baliza e juiz.",
            description: "Diferentes dos CEPs (Apenas para pesquisas da instituição com cobaia ou projeto), as grandes alas de Terapia Intensiva hoje adotam em rotina Conselhos clínicos Bioéticos e capelães nas rotinas intersetoriais.",
            topics: ["Conflito Médico-Familiar", "Alocação de Vagas", "Diretivas Antecipadas"],
            topicsDetails: [
                { title: "Alocação (Pandemias)", content: "<p>A Pandemia de COVID-19 demandou decisões difíceis (O paciente A ou o B receberão o oxigênio que é o último no estoque?). Esse é o Princípio de Justiça alocativa balizado num protocolo.</p>" },
                { title: "Diretivas Antecipadas de Vontade", content: "<p>O 'Testamento vital'. Documento redigido por um doente antes das crises mentais ou falha cognitiva extrema que atesta até quando (e o que ele quer pro seu corpo) quando uma UTI lhe faltar lucidez com atuações de limitação no oxigênio e de intubação indesejada.</p>" },
                { title: "O Dever Fiduciário", content: "<p>A mediação que esses comissários conduzem para garantir sempre um acordo seguro entre a equipe do laboratório, as vontades do hospital mercantil e o acolhimento espiritual dos familiares e cuidadores primários do falecido do leito.</p>" }
            ],
            question: "Quem resolve se duas pessoas estiverem em perigo e houver apenas 1 dose da medicação cara? São as prioridades de VIP ou classe social na emergência e protocolo universal?",
            answer: "A justiça bioética na urgência (o Sistema Manchester de triagem e a alocação de risco) decide através de 'Condições Clínicas de Prognósticos Globais e chances resolutivas em viabilidade de vida utilitárias', as filas não devem nunca utilizar viés de renda econômica, etnia, moral da pessoa e afins.",
            details: {
                subtitle: "// Estudo das Normas em Equidade:",
                points: ["Saber e internalizar as garantias ao não-preconceito inerente nos tratamentos.", "Os casos devem ser definidos pelo maior beneficio global na falha macro social."]
            }
        }
    ]
};
