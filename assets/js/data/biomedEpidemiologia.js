export const biomedEpidemiologia = {
    title: "Epidemiologia",
    theme: "purple",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="mx-auto mb-4"><path d="M2 12h4l3-9 5 18 3-9h5"/></svg>`,
    summary: "O estudo da distribuição e dos determinantes das enfermidades na população.",
    cards: [
        {
            id: 1,
            title: "Tríade Epidemiológica",
            tip: "O Agente, o Hospedeiro e o Meio Ambiente.",
            description: "O modelo clássico de causa das doenças infecciosas. Para que ocorra um surto ou epidemia, a tríade precisa estar interligada e desequilibrada.",
            topics: ["Agente Etiológico", "Hospedeiro", "O Meio"],
            topicsDetails: [
                { title: "O Agente", content: "<p>O microrganismo ou patógeno causador da doença (vírus da dengue, bactéria da tuberculose, parasita da malária).</p>" },
                { title: "Hospedeiro", content: "<p>O ser vivo (humano ou animal suscetível) que abriga o agente. Depende de fatores genéticos, imunidade e idade.</p>" },
                { title: "O Meio Ambiente", content: "<p>Os fatores externos que facilitam o encontro do agente com o hospedeiro (condições sanitárias, clima chuvoso para mosquitos, habitações precárias).</p>" }
            ],
            question: "Na doença de Chagas, o protozoário <i>Trypanosoma cruzi</i> é considerado o hospedeiro, o meio ou o agente da patogênese na tríade epidemiológica?",
            answer: "Ele é o Agente Etiológico (ou infeccioso). O agente causador biológico. Lembre-se que o mosquito 'barbeiro' atua no meio como o vetor transmissor, e o homem é o hospedeiro suscetível da picada.",
            details: {
                subtitle: "// Como memorizar:",
                points: ["Quebrar a tríade é o objetivo da saúde pública (ex: vacinar protege o hospedeiro; saneamento básico quebra o vetor no meio)."]
            }
        },
        {
            id: 2,
            title: "Endemia, Epidemia e Pandemia",
            tip: "Diferenciando o tamanho dos surtos.",
            description: "A classificação da presença de uma doença em um território e como ela foge do controle em certos períodos chuvosos ou mutacionais.",
            topics: ["Endemia Constante", "Epidemia Rápida", "Pandemia Global"],
            topicsDetails: [
                { title: "Endemia", content: "<p>A doença está presente de forma constante e 'esperada' em determinada região (ex: Malária na região Norte do Brasil). Não é um surto, é uma marca do território estável em número.</p>" },
                { title: "Epidemia", content: "<p>Quando o número de novos casos cresce de forma GIGANTE e súbita, ultrapassando rapidamente as expectativas das autoridades em uma região e fugindo do controle imunológico ou das estações do mosquito.</p>" },
                { title: "Pandemia", content: "<p>A epidemia que cruzou oceanos e continentes. Um surto global incontrolável e massivo atingindo vários países quase que simultaneamente (Ex: AIDS, COVID-19, Gripe Espanhola).</p>" }
            ],
            question: "Quando chega o verão no Rio de Janeiro, o número de casos de Dengue aumenta exorbitantemente e foge dos limiares da normalidade, o que configura isso segundo os níveis as terminologias das investigações em surto e epidemiologia em gráficos sazonais das doenças ali localizadas sazonais do vetor?",
            answer: "Isso configura como uma grande Epidemia sazonal epidêmica regional das estatísticas de contágio descontrolado acimas das expectativas que explodem e esticam as linhas da vigilância fugindo num curto espaço ali do basal nos surtos desastrados repentinos das linhas limiares aceitável na bio e na epidemiologia nas arboviroses do inseto ou casos virais local.",
            details: {
                subtitle: "// Diferença para Provas:",
                points: ["Endemia: Comum, contínua e regionalizada no limite. Pandêmico: Viajante mundo, letal, aéreo continente fronteira do pânico mundos."],
            }
        }
    ]
};
