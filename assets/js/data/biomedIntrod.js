export const biomedIntrod = {
    title: "Introdução à Biomedicina",
    theme: "purple",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="mx-auto mb-4"><path d="M9 2v10l-4.5 9h15L15 12V2"/><path d="M9 2h6"/><path d="M5 16h14"/></svg>`,
    summary: "Conceitos fundamentais de histologia, biologia celular e fisiologia geral para iniciar na biomedicina.",
    cards: [
        {
            id: 1,
            title: "O que é Biomedicina",
            tip: "A ponte entre a biologia e a prática médica.",
            description: "A Biomedicina é a ciência voltada para a pesquisa e o diagnóstico clínico. Ela investiga as causas das doenças, seus mecanismos e as formas de tratamento.",
            topics: ["Diagnóstico Clínico", "Pesquisa Científica", "Biotecnologia"],
            topicsDetails: [
                { title: "Diagnóstico Clínico", content: "<p>Base na realização de exames laboratoriais (sangue, urina, bioimagem) para detectar anomalias e orientar o tratamento médico.</p>" },
                { title: "Pesquisa Científica", content: "<p>Atuação em laboratórios buscando a cura de doenças, a criação de métodos terapêuticos e o desenvolvimento de vacinas.</p>" },
                { title: "Biotecnologia", content: "<p>Aplicação da ciência e tecnologia em seres vivos para produzir bens e serviços, como manipulação genética.</p>" }
            ],
            question: "Por que a Biomedicina é fundamental para a Medicina moderna?",
            answer: "Porque o Biomédico fornece embasamento científico e exames diagnósticos precisos que permitem aos médicos identificar patologias corretamente e definir o tratamento adequado.",
            details: {
                subtitle: "// Áreas de atuação do biomédico:",
                points: [
                    "Análises Clínicas e Toxicológicas.",
                    "Pesquisa Científica e Acadêmica.",
                    "Biologia Molecular e Genética."
                ]
            }
        },
        {
            id: 2,
            title: "Biologia Celular",
            tip: "O estudo da unidade básica da vida.",
            description: "Compreender a estrutura, função e comportamento das células (eucarióticas e procarióticas) é o primeiro passo para entender o corpo humano e os patógenos.",
            topics: ["Membrana Plasmática", "Organelas", "Divisão Celular"],
            topicsDetails: [
                { title: "Membrana Plasmática", content: "<p>Estrutura semipermeável que delimita a célula, controlando a entrada e saída de substâncias através de transporte ativo e passivo.</p>" },
                { title: "Organelas", content: "<p>Estruturas internas como a mitocôndria (respiração celular) e os ribossomos (síntese de proteínas) que executam as funções vitais.</p>" },
                { title: "Divisão Celular", content: "<p>Processos de mitose (crescimento e reposição) e meiose (formação de gametas) essenciais para a manutenção da vida e da variabilidade genética.</p>" }
            ],
            question: "Qual organela é responsável pela produção de energia (ATP) na célula eucarionte?",
            answer: "A mitocôndria é a organela responsável pela respiração celular, gerando energia (ATP) para as funções celulares.",
            details: {
                subtitle: "// Conceitos centrais em citologia:",
                points: [
                    "Organização básica da célula eucarionte.",
                    "Função das principais organelas.",
                    "Diferença entre Mitose e Meiose."
                ]
            }
        },
        {
            id: 3,
            title: "Histologia",
            tip: "O estudo dos tecidos que formam quem somos.",
            description: "A histologia estuda as células e o material extracelular agrupados em tecidos, que juntos formam os órgãos do nosso corpo.",
            topics: ["Epitelial", "Conjuntivo", "Muscular e Nervoso"],
            topicsDetails: [
                { title: "Tecido Epitelial", content: "<p>Reveste as superfícies corporais, cavidades e forma as glândulas. É caracterizado por células muito próximas.</p>" },
                { title: "Tecido Conjuntivo", content: "<p>Sustenta, une e protege outros tecidos. É rico em matriz extracelular. Inclui osso, sangue, cartilagem e gordura.</p>" },
                { title: "Muscular e Nervoso", content: "<p>O muscular é responsável pelo movimento (contração) e o nervoso pela recepção de estímulos e condução de impulsos elétricos.</p>" }
            ],
            question: "O sangue é considerado que tipo de tecido principal?",
            answer: "O sangue é um tipo especial de tecido conjuntivo (tecido conjuntivo sanguíneo), com matriz extracelular líquida chamada de plasma.",
            details: {
                subtitle: "// Os 4 tecidos fundamentais:",
                points: [
                    "Epitelial (revestimento e secreção).",
                    "Conjuntivo (preenchimento, sustentação e transporte).",
                    "Muscular (contração e movimento).",
                    "Nervoso (comunicação via impulsos elétricos)."
                ]
            }
        },
        {
            id: 4,
            title: "Sangue e Imunologia",
            tip: "O sistema de defesa e transporte.",
            description: "Estudo dos componentes do sangue e do sistema imunológico, responsável por defender o corpo contra infecções.",
            topics: ["Glóbulos Vermelhos", "Leucócitos", "Anticorpos"],
            topicsDetails: [
                { title: "Glóbulos Vermelhos", content: "<p>Também chamados de hemácias ou eritrócitos, transportam oxigênio usando a hemoglobina.</p>" },
                { title: "Leucócitos", content: "<p>As células brancas do sangue, responsáveis pela defesa atuando em infecções e processos alérgicos.</p>" },
                { title: "Anticorpos", content: "<p>Proteínas produzidas pelos linfócitos B para neutralizar antígenos específicos (vírus, bactérias).</p>" }
            ],
            question: "Qual célula sanguínea é responsável pela coagulação do sangue?",
            answer: "As plaquetas (ou trombócitos), que são fragmentos celulares que atuam na hemostasia, prevenindo sangramentos.",
            details: {
                subtitle: "// Componentes do sangue:",
                points: ["Plasma (parte líquida).", "Hemácias (transporte de O2).", "Leucócitos (defesa).", "Plaquetas (coagulação)."]
            }
        },
        {
            id: 5,
            title: "Microbiologia Básica",
            tip: "O estudo de organismos microscópicos.",
            description: "Uma área fundamental da biomedicina focada no estudo de bactérias, vírus, fungos e seu impacto na saúde e na doença.",
            topics: ["Bactérias", "Vírus", "Fungos"],
            topicsDetails: [
                { title: "Bactérias", content: "<p>Organismos unicelulares procariotos. Podem ser benéficos (microbiota) ou patogênicos. Tratados com antibióticos.</p>" },
                { title: "Vírus", content: "<p>Agentes infecciosos acelulares compostos de material genético (DNA ou RNA) e um envoltório proteico; parasitas intracelulares obrigatórios.</p>" },
                { title: "Fungos", content: "<p>Organismos eucariotos (leveduras ou bolores) que causam infecções fúngicas conhecidas como micoses.</p>" }
            ],
            question: "Qual das seguintes infecções não pode ser tratada com antibióticos: tuberculose, sífilis ou gripe (influenza)?",
            answer: "A gripe (influenza), pois é causada por um vírus. Antibióticos são eficazes apenas contra infecções bacterianas.",
            details: {
                subtitle: "// Técnicas comuns:",
                points: ["Coloração de Gram (Bactérias Gram+ e Gram-).", "Meios de cultura ágar.", "Antibiogramas."]
            }
        },
        {
            id: 6,
            title: "Parasitologia",
            tip: "A biologia dos parasitas humanos.",
            description: "O estudo das doenças causadas por protozoários, helmintos (vermes) e artrópodes que dependem de um hospedeiro humano.",
            topics: ["Protozoários", "Helmintos", "Vetores"],
            topicsDetails: [
                { title: "Protozoários", content: "<p>Organismos unicelulares eucariotos (ex: Plasmodium, causador da malária, ou Trypanosoma cruzi, doença de Chagas).</p>" },
                { title: "Helmintos", content: "<p>Vermes parasitas divididos em Nematódeos (cilíndricos) e Platelmintos (achatados). Causam verminoses.</p>" },
                { title: "Vetores", content: "<p>Organismos (frequentemente artrópodes, como mosquitos) que transmitem o parasita de um hospedeiro infectado a outro suscetível.</p>" }
            ],
            question: "Na Doença de Chagas, o barbeiro atua como qual elemento na cadeia de transmissão?",
            answer: "O inseto barbeiro atua como o vetor da doença, transmitindo o protozoário Trypanosoma cruzi para o ser humano.",
            details: {
                subtitle: "// Prevenção e controle:",
                points: ["Saneamento básico.", "Higiene pessoal.", "Controle de vetores."]
            }
        },
        {
            id: 7,
            title: "Fisiologia Geral",
            tip: "O funcionamento normal do corpo humano.",
            description: "A disciplina que estuda o funcionamento mecânico, físico e bioquímico dos sistemas de órgãos e a manutenção da estabilidade do corpo.",
            topics: ["Homeostase", "Sistemas", "Sinalização"],
            topicsDetails: [
                { title: "Homeostase", content: "<p>A capacidade do corpo de manter um ambiente interno estável, apesar das variações no ambiente externo (ex: controle de temperatura e pH).</p>" },
                { title: "Sistemas", content: "<p>A integração dos sistemas respiratório, circulatório, nervoso, e endócrino para o sustento da vida.</p>" },
                { title: "Sinalização Celular", content: "<p>Como células se comunicam por liberação de hormônios ou neurotransmissores.</p>" }
            ],
            question: "Qual sistema é responsável pela regulação lenta e prolongada das atividades corporais usando hormônios na corrente sanguínea?",
            answer: "O Sistema Endócrino, que utiliza hormônios liberados na corrente sanguínea para atingir tecidos-alvo e regular o metabolismo.",
            details: {
                subtitle: "// Eixos fisiológicos principais:",
                points: ["Sistema nervoso e endócrino formam os principais controladores da homeostase."]
            }
        },
        {
            id: 8,
            title: "Genética Básica e Molecular",
            tip: "A linguagem da vida.",
            description: "Estudo dos genes, hereditariedade e variação nos organismos vitais para diagnósticos e na emergente medicina de precisão.",
            topics: ["DNA e RNA", "Replicacão e Transcrição", "Mutações"],
            topicsDetails: [
                { title: "DNA e RNA", content: "<p>Macromoléculas de ácidos nucleicos. O DNA armazena as informações, o RNA traduz essas informações em proteínas.</p>" },
                { title: "O Dogma Central", content: "<p>DNA se replica -> é transcrito em RNA mensageiro -> que é traduzido em Proteínas pelos ribossomos.</p>" },
                { title: "Mutações", content: "<p>Alterações na sequência de nucleotídeos, que podem causar doenças genéticas ou câncer, mas que também são a base da evolução biológica.</p>" }
            ],
            question: "Se uma molécula tem Uracila (U) no lugar de Timina (T) e seu formato é de uma fita simples, qual molécula é essa?",
            answer: "Trata-se de uma molécula de RNA (Ácido Ribonucleico). O DNA usa Timina e é formado, tipicamente, por dupla hélice.",
            details: {
                subtitle: "// Bases nitrogenadas:",
                points: ["DNA: Adenina, Citosina, Guanina, Timina.", "RNA: Adenina, Citosina, Guanina, Uracila."]
            }
        },
        {
            id: 9,
            title: "Bioquímica Básica",
            tip: "A química dos processos biológicos.",
            description: "Fundamentos das reações químicas presentes nos organismos. O biomédico utiliza isso diariamente para exames de glicemia, colesterol, ureia, etc.",
            topics: ["Carboidratos", "Proteínas e Enzimas", "Glicólise"],
            topicsDetails: [
                { title: "Macromoléculas", content: "<p>As principais estruturas são Carboidratos (energia rápida), Lipídios (reserva/estrutura), Proteínas (funções estruturais/catálise) e Ácidos Nucleicos.</p>" },
                { title: "Enzimas", content: "<p>Proteínas que atuam como catalisadores biológicos (aceleram as reações químicas sem serem consumidas).</p>" },
                { title: "Metabolismo", content: "<p>Divide-se em Catabolismo (quebra para gerar energia, ex. Glicólise) e Anabolismo (construção de moléculas).</p>" }
            ],
            question: "Que hormônio o pâncreas libera para reduzir a concentração de glicose (carboidrato) no sangue?",
            answer: "A Insulina. Ela estimula a entrada de glicose nas células e seu armazenamento na forma de glicogênio.",
            details: {
                subtitle: "// Fases do metabolismo celular em eucariotos:",
                points: ["Glicólise (citoplasma).", "Ciclo de Krebs (mitocôndria).", "Cadeia Respiratória (mitocôndria)."]
            }
        },
        {
            id: 10,
            title: "Biossegurança Laboratorial",
            tip: "Prevenir para pesquisar com segurança.",
            description: "Regras e protocolos necessários para a prevenção, minimização e eliminação de riscos na pesquisa ou nos diagnósticos clínicos.",
            topics: ["EPI e EPC", "Níveis de Biossegurança", "Descarte"],
            topicsDetails: [
                { title: "EPI e EPC", content: "<p>Equipamentos de Proteção Individual (luvas, jaleco) e Coletivo (capela de exaustão, chuveiro de emergência).</p>" },
                { title: "Níveis (NB)", content: "<p>O grau de controle do laboratório vai de NB-1 (risco mínimo, ex. leveduras) até NB-4 (risco extremo, ex. vírus Ebola).</p>" },
                { title: "Gestão de Resíduos", content: "<p>Descarte correto separado por resíduos químicos, biológicos (infectantes) e perfurocortantes (em caixas amareladas específicas).</p>" }
            ],
            question: "Onde um biomédico deve realizar o descarte de agulhas e bisturis usados em uma coleta de sangue?",
            answer: "Em recipientes rígidos próprios para perfurocortantes (geralmente caixas amarelas de papelão resistente à perfuração), nunca em lixo comum ou sacos plásticos biológicos.",
            details: {
                subtitle: "// Princípios de Riscos:",
                points: ["Risco Biológico: Bactérias, vírus (cor vermelha).", "Risco Químico: Ácidos, reagentes tóxicos.", "Risco Físico: Radiação, calor extremo."]
            }
        }
    ]
};
