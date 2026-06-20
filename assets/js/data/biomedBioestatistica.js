export const biomedBioestatistica = {
    title: "Bioestatística",
    theme: "purple",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="mx-auto mb-4"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
    summary: "Ferramentas matemáticas aplicadas à saúde para compreender estudos, validar tratamentos e entender o adoecimento em populações.",
    cards: [
        {
            id: 1,
            title: "O P-valor e a Significância Estátistica",
            tip: "O juiz que diz se foi coincidência.",
            description: "No coração de todo artigo científico na área de biomedicina. É ele quem define se um novo antibiótico realmente funciona ou se os pacientes sararam por mera sorte na natureza.",
            topics: ["A Hipótese Nula", "Limite de Confiabilidade", "Interpretação Exata"],
            topicsDetails: [
                { title: "A Hipótese Nula (H0)", content: "<p>Para provar algo na ciência (ex: o remédio abaixa a pressão), começa-se assumindo o contrário: 'Este remédio não faz nada/É igual à água no organismo'. Essa é a H0.</p>" },
                { title: "Definição do P-valor", content: "<p>É a probabilidade dos resultados do laboratório terem acontecido SÓ POR SORTE do acaso, caso a Hipótese Nula fosse verdade absoluta.</p>" },
                { title: "A Regra de Ouro (p < 0,05)", content: "<p>Se probabilidade dessa melhoria fantástica ter sido sorte foi menor que 5% (p<0,05), rejeitamos o achismo de coincidência, mandamos a H0 pro lixo científico e aclamamos estatisticamente significante a pesquisa.</p>" }
            ],
            question: "Lendo um ensaio clínico sobre uma nova vacina anticâncer inovador nas pesquisas oncológicas; o resultado final do teste e gráficos mostrou Valor-P de exatos 'p = 0,30'. Essa vacina pode ir no mercado salvadora e provou eficácia validade certa no biológico combate ou as taxas descartam isso com as falhas provadas ali do mero acaso testado em ratos ali estatísticos das vacina de câncer não-eficaz na tabela em números biológico geral no laudo?",
            answer: "Os resultados apontaram uma massiva e falha estatística terrível, logo NÃO PODE ir merca validada nos gráficos em números. O p=0,30 é traduzido biologicamente em bioestatística cruas em 30% das chances; ou terrivelmente atestado de 'Se esguichar água com sal naquelas ratos do câncer em testes sem medicações os câncer morreria sumia igual nos tecidos puramente com sorte orgânicos imunologia da vida biológicas natural num acaso de trinta porcentagem da vez'. Logo nós só validamos vacinas remédios e publicamos nos 5% a baixo do crivo de margem na margem P menor da falha 0,05% das biologi e estatistica bio.",
            details: {
                subtitle: "// Como analisar rápido:",
                points: ["O erro mais estúpido em artigos: Um P-valor enorme significa que os autores falharam em ver a diferença do placebo x droga."]
            }
        },
        {
            id: 2,
            title: "Tipos de Variáveis",
            tip: "Qualitativa x Quantitativa.",
            description: "A organização primaria fundamental antes mesmo de se jogar os dados na calculadora. Variáveis são as qualidades biológicas mensuradas em ensaio em pacientes humanos as planilhas biológicas ali em laboratórios excel, separáveis em suas propriedades de numéricos ou classe estátistica nas saúde.",
            topics: ["Quantitativa Discreta x Contínua", "Qualitativa Nominal", "Qualitativa Ordinal"],
            topicsDetails: [
                { title: "Quantitativas Discretas e Continuas", content: "<p><b>Contínua</b> (A aceita vírgulas e infinitésimos no relógio das medidas do peso da balança 60,323kg corporal do rato ou 1,73m paciente altura no ensaios de sangue mL volumes e de colesterol mg/dl quebrados fracionadas dos número continuados infinitas). <br> <b>Discreta</b> (Não quebra em meio pedaço - Exemplificando batimentos no pulsos por minuto dos cardiologista nas UTI em ritmos, ou em quantias filhos das proles nas mulheres e dosagem comprimidos redondas e dos células linfócitos da Câmara Neubauer - São saltinhos de contagem do números um a dois números inteiros duros sadios do paciente número). </p>" },
                { title: "Qualitativas Nominais e do Nomes Rótulo", content: "<p>Categorais que nã possuem nas fileiras gradiente ordens do ranking no laboratórios clínicas; ou são apenas 'rótulos dos grupos'. Cor dos Olhos loiros x escuros no DNA da Bio, As Raças e étnias. Os tipos de Exames de Hemácias letrais dos Tipos AB0 de Sangramento dos grupos - não tem sangue A superior O ou inferior estaticamente em valores ordinais números peso e grau, é puramente Nome Categoria do Atributo Nominal Categóricas do pacientes. ", },
                { title: "Qualitativas Ordinais com hierarquica dor nas filas", content: "<p>Categorias onde nós enxerga e monta um grau explícito gradiente evolução de status orgânico nos estados biológicos clínicas nas pesquisas - Estágios grave leves dos cânceres nas I,II,III; Níveis fortes de Ansiedade de escalas; Classe Socio-Média ricos, de dor e escolarizações pacientes.",
                }
            ],
            question: "Num estudo biológico demográfico o biomédico e sanitarista colhem numa ficha excel 10 mil cidadães pra verificar perfil cardíacos e eles pergunta pra população seu 'Grau severo leve moderada dor peitos agudos', 'Seu estado Civis em desquite em casamentos solteiros puros'. Em qual das categorias da análises variáveis estatística de bio estatística a idade civil do pacientes entram categórica? As quantia ordinal e numérica do nominal de pacientes nas categorizadas descrições clínicas qual do estado civis o casada é?  ordinal no ranking das categoria qualitativa estado civil social ou de nominal sem pesos no civil?",
            answer: "Estado Civil do humanos nas estatística bio, entra numa forma categórica chamadas a puras de Qualitativa Nominal (Uma vez que 'ser viúva', ou num grupo divorciadas nas planilhas não detém pesos no número hierarquicos como nível das classe ou estágios tumorais; é mero carimbo dos nomes sem níveis ordenados em qualitativo cruas dos nominal nas tabela de variáveis). Enquanto nível nas dor no peito das anginas moderadas em severas categorizam qualitativas Ordinais em hierárquicas gradiente puros estatística bio em Excel SPSS.",
            details: {
                subtitle: "// Lembrar sempre:",
                points: ["Medidas na régua bio, termômetros analítico e nas vidros ou idade é Continuada sempre na fracionada matemática dos peso."]
            }
        },
        {
            id: 3,
            title: "Epidemiologia vs Bioestatística",
            tip: "Cunhados, mas separados na essência em saúde pública da ciência médica matemática biológicas da área das epidemias doenças vidas e dos gráficos matemáticos das doenças.",
            description: "A grande parceira. Uma fornece o software pesado com as contas os intervalos e a matemática em p-value estatísticas; a epidemiologia veste essa couraça na população orgânicas para estuda surtos, risco relativos vacinais eficácias nos vírus vidas e prevenções públicas nas SUS vigilância vidas.",
            topics: ["As funções em cálculos das taxas em Incidências vs a Prevalência das bio epidemiológicas nas vida cruzada estatística!"],
            topicsDetails: [
                { title: "Prevalência e do Quantos 'Retratos' Têm Ali Fotográficos em Saúde na Estatística Biologia?", content: "<p>Prevalência mede de uma 'foto instantânea', um total de 'QUANTOS TEM MALS/DOENTES AGORA'. No mundo na bacia total, velhos antigos nas doenças e recentes crónicos somados dos totais; Casos da diabetes altas que não sara por década!.</p>" },
                { title: "Incidência o Radar Novo em Rastreio", content: "<p>O termo bio em incidências é o filme rotativo correndo rápido focada 'Só nas NOVAS Aquisição dos CASOS frescos!'. Útil em rastrear epidemias ágeis e mortal surtos zika! Uma doenças da constipações gripezinha tem fortificadas absurdas no Inverno das Incidência, em espirros virais espalhando-se de repente.",
                }
            ],
            question: "Nas estatística do posto com bio a 'Incidência' na epidemiologia difere em peso matemático estatística de prevalentes. Nas grandes catástrofes epidémica virológicas em mundo da varíolos os surtos em disparadas da nova variante X e a asma velhacas que a criatura teve vida as décadas! Qual é as variáveis da saúde dos números estatísticos as 2 que mapeiam essas e por q as bio contam o filme da nova vida X das contagens e não as fotos velhacas ali?",
            answer: "A Epidemio usa as INCIDÊNCIAS em novas asma variante X virais a avaliar os Casos Recentes Inédito Risco contagiantes das agulhas velocidade nas espalhas (risco do momento em adoecimento na epidemia frescas bio-contagiantes e taxa velocidade incidêncas da doença em doentes números) enquanto as Prevalências (retratos fotográficos antigas paradas cronificadas doente geral de hipertensão diabetes num somatório contagens crônicas estáticas vidas estatística total doente num povo no tempo foto total na balança na massa e do mundo na saúdes populacional estatística contagens!). ",
            details: {
                subtitle: "// Mnemônica:",
                points: ["Incidência = Casos Inéditos e Novos no radar da risco das velocidade epidemias! Prevalência= Todos juntos prevalecendo hoje do adoecidos crónicos do fotográfica velha ou o novas."]
            }
        }
    ]
};
