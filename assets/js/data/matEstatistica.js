export const matEstatistica = {
    title: "Estatística Básica",
    theme: "green",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="mx-auto mb-4"><path d="M3 3v18h18"/><rect width="4" height="7" x="7" y="10" rx="1"/><rect width="4" height="12" x="15" y="5" rx="1"/></svg>`,
    summary: "As bases da análise de dados: como coletar, descrever, quantificar e tirar conclusões confiáveis sobre grupos de informações.",
    cards: [
        {
            id: 1,
            title: "Medidas de Tendência Central",
            tip: "Onde estão concentrados os dados.",
            description: "Elas buscam representar um conjunto de dados resumindo onde a maioria dos valores se agrupa.",
            topics: ["Média", "Mediana", "Moda"],
            topicsDetails: [
                { title: "Média (Aritmética)", content: "<p>A soma de todos os valores dividida pela quantidade de observações. Muito sensível aos 'outliers' (pontos fora da curva).</p>" },
                { title: "Mediana", content: "<p>É o valor que ocupa a posição central quando os dados são ordenados crescentemente. É mais robusta que a média porque não é influenciada por valores extremamente altos ou baixos.</p>" },
                { title: "Moda", content: "<p>O valor que mais se repete (aparece mais frequentemente) no conjunto de dados.</p>" }
            ],
            question: "Se grande parte dos funcionários de uma empresa ganha R$ 2.000, e o chefe ganha R$ 80.000, qual métrica (média ou mediana) representa melhor o 'salário comum'?",
            answer: "A mediana é a representação muito mais fiel da realidade. O mega salário de R$ 80.000 faria a média subir artificialmente, não sendo um reflexo claro do 'salário comum' da população avaliada.",
            details: {
                subtitle: "// Como analisar:",
                points: [
                    "Média: visão ampla e sensível.",
                    "Mediana: foco exato no meio ordenado e cético a outliers.",
                    "Moda: item de maior frequência (pode não existir em alguns dados)."
                ]
            }
        },
        {
            id: 2,
            title: "Medidas de Dispersão",
            tip: "O quão 'espalhados' os dados estão da média.",
            description: "Uma vez que vimos as tendências centrais, como saber quão confiáveis esses números-base são? A dispersão mostra quão longes os dados caem da média.",
            topics: ["Amplitude", "Variância", "Desvio Padrão"],
            topicsDetails: [
                { title: "Amplitude", content: "<p>O método mais simples de se calcular: a diferença máxima obtida entre o maior valor e o menor valor. Ex: Idade máxima - Idade mínima.</p>" },
                { title: "Variância", content: "<p>Média do quadrado da diferença dos dados frente a média central. Por elevar ao quadrado, punindo a distância severa e descartando resultados nulos ou com sinal trocado, ela costuma gerar métricas grandiosas e pouco intuitivas.</p>" },
                { title: "Desvio Padrão", content: "<p>É a raiz quadrada da Variância. É a medida de dispersão preferida mundialmente pois sua métrica volta ficar na mesma unidade base que o dado que estávamos estudando, indicando a regularidade de afastar da média.</p>" }
            ],
            question: "Duas salas de aula tiveram média 7 na prova. A Sala A tem Desvio Padrão igual a 1. A sala B tem Desvio Padrão igual a 4. Quem foi mais regular?",
            answer: "As notas da Sala A. Apesar das duas salas registrarem média final igual a 7,0, a Sala A conteve os alunos próximos da média central, ao contrário de B, onde alguns podem ter zerado enquanto grandes outros gabaritaram.",
            details: {
                subtitle: "// Sobre variabilidade:",
                points: [
                    "Sinaliza risco e confiabilidade.",
                    "Alto desvio padrão indica dados bem esparramados.",
                    "Baixo desvio indica uniformidade."
                ]
            }
        },
        {
            id: 3,
            title: "Probabilidade Básica",
            tip: "Eventos desejados sobre quantidade de eventos possíveis.",
            description: "A chance bruta ou likelihood de algo isolado se manifestar em um espaço amostral de alternativas.",
            topics: ["Definição", "Eventos Independentes", "Mutuamente Exclusivos"],
            topicsDetails: [
                { title: "Definição", content: "<p>P(A) é número total de casos nos quais o fenômeno corre, dividido pelo número total dos cenários criados. Ex: 1 chance em 6 na jogada do dado.</p>" },
                { title: "Independentes", content: "<p>Múltiplos testes onde o primeiro jogado não influi nas chances do que acontece com o segundo jogado. (Dado após Moeda).</p>" },
                { title: "Mutuamente Exclusivos", content: "<p>Aquilo não pode acontecer de duas vias diferentes ao mesmo tempo. Acontecer um já automaticamente impõe que é impossível ter ocorrido o oposto no exato ciclo focado.</p>" }
            ],
            question: "No lançamento de um dado tradicional limpo (não roubado) de seis faces duplamente seguido. Qual a chance de ser tirado dois 6?",
            answer: "Os laços e saídas são independentes, portanto o segundo nunca vai ligar pro primeiro:  (1/6) * (1/6) = 1 sobre 36 (o equivalente a 2,77%).",
            details: {
                subtitle: "// Chaves probabilísticas:",
                points: [
                    "A probabilidade (P) varia entre 0 (impossível) e 1 (100% de chance).",
                    "Eventos independentes: Exige multiplicação (*).",
                    "A soma das chances do espaço amostral é garantidamente = 1."
                ]
            }
        },
        {
            id: 4,
            title: "A Distribuição Normal",
            tip: "A curva em forma de sino.",
            description: "O modelo estatístico mais importante do mundo. Ele descreve como muitas características naturais (altura, peso, notas em provas) se distribuem em torno da média.",
            topics: ["Formato de Sino", "A Regra 68-95-99.7", "Simetria"],
            topicsDetails: [
                { title: "Simetria Perfeita", content: "<p>Em uma distribuição normal perfeita, a Média, a Mediana e a Moda têm exatamente o mesmo valor e ficam no centro exato da curva.</p>" },
                { title: "A Regra Empírica", content: "<p>Aproximadamente 68% dos dados caem a até 1 Desvio Padrão da média; 95% em até 2 DP; e 99.7% em até 3 DP.</p>" },
                { title: "Universalidade", content: "<p>Devido ao Teorema do Limite Central, médias de grandes amostras tendem a formar uma Normal, mesmo que a população original não seja normal.</p>" }
            ],
            question: "Se as alturas de uma cidade seguem uma distribuição normal com média de 1,70m e Desvio Padrão (DP) de 0,10m, que percentual da população tem entre 1,60m e 1,80m?",
            answer: "Cerca de 68%. Como 1,60m é a média menos 1 DP e 1,80m é a média mais 1 DP, a zona entre -1 DP e +1 DP abrange 68% dos dados.",
            details: {
                subtitle: "// Características Chave:",
                points: ["Metade dos dados fica acima da média, metade fica abaixo.", "É a base para testes como o Teste-T e ANOVA."]
            }
        },
        {
            id: 5,
            title: "Probabilidade Condicional",
            tip: "Eventos limitados a informações prévias.",
            description: "A chance de um evento ocorrer, SABENDO SUMARIAMENTE que outro evento já ocorreu. Muda todo o espaço amostral original.",
            topics: ["Fórmula Base", "Teorema de Bayes", "Independência"],
            topicsDetails: [
                { title: "A Lógica", content: "<p>A notação P(A|B) significa 'A probabilidade de acontecer A, dado que B já aconteceu'. O Universo agora gira apenas em torno de B.</p>" },
                { title: "Teorema de Bayes", content: "<p>Permite 'inverter' a condição. Ajuda a descobrir a chance de uma pessoa ter a doença (A) dado que o teste deu positivo (B), com base na chance do teste dar positivo dado que ela tem a doença.</p>" },
                { title: "Casos Médicos", content: "<p>Usado para calcular sensibilidade, especificidade e valores preditivos de exames laboratoriais.</p>" }
            ],
            question: "Você lança um dado de 6 faces. Eu espio o dado e te digo: 'Caiu um número par'. Qual a nova probabilidade de o número ser o 6?",
            answer: "A probabilidade é 1/3. Antes era 1/6. Mas, sabendo que é par (2, 4 ou 6), o nosso universo (espaço amostral) foi reduzido a apenas 3 opções. Uma delas é o 6.",
            details: {
                subtitle: "// Dicas Práticas:",
                points: ["Reduza o denominador para as novas condições.", "Condicionalidade altera todo cenário da amostra."]
            }
        },
        {
            id: 6,
            title: "Amostragem",
            tip: "Escolhendo a parte para entender o todo.",
            description: "Para não entrevistar um país inteiro ou testar o sangue completo de uma pessoa, extrai-se uma amostra. A amostragem ensina como pegar a fatia mais representativa.",
            topics: ["Amostra vs População", "Amostra Aleatória", "Viés (Bias)"],
            topicsDetails: [
                { title: "População vs Amostra", content: "<p>A população é o conjunto universo que você quer estudar (ex: Todos os eleitores). Amostra é o pedaço prático (ex: 2.000 pessoas nas ruas).</p>" },
                { title: "Amostragem Aleatória Simples", content: "<p>Para um estudo ser justificado cientificamente, todos os membros da população idealmente deveriam ter igual chance de ser sorteados.</p>" },
                { title: "Viés de Seleção", content: "<p>O que acontece quando você faz uma pesquisa telefônica num bairro rico para decidir a opinião nacional: a amostra é corrompida (não-representativa).</p>" }
            ],
            question: "Por que uma amostragem de conveniência (entrevistar quem passa na frente da sua faculdade) é mal avaliada na ciência?",
            answer: "Porque carece de aleatoriedade representativa e introduz viés de seleção. Pessoas que passam ali compartilham perfis regionais ou etários iguais, não representando toda visão da população.",
            details: {
                subtitle: "// Tipos de amostragem probabilística:",
                points: ["Aleatória simples (Sorteio justo).", "Estratificada (Respeita proporções de gênero, por ex).", "Sistemática (Pular a cada X pessoas)."]
            }
        },
        {
            id: 7,
            title: "Teste de Hipóteses",
            tip: "Julgando se a pesquisa deu resultado.",
            description: "O mecanismo metodológico para decidir se as descobertas de um ensaio clínico foram reais ou apenas mera obra irônica do 'acaso'.",
            topics: ["Hipótese Nula (H0)", "O Valor-p (p-value)", "Margem de Rejeição"],
            topicsDetails: [
                { title: "H0 e H1", content: "<p>A Hipótese Nula (H0) diz que 'Não há diferença/A nova vacina não funciona'. O foco de quase todo estudo é provar que H0 é falso.</p>" },
                { title: "Valor-P (p-value)", content: "<p>A probabilidade de você ter obtido aquele resultado maravilhoso SÓ POR SORTE, se a vacina na verdade fosse inútil (H0 fosse verdadeira).</p>" },
                { title: "Significância (Alpha)", content: "<p>O limite que combinamos. Geralmente p < 0.05. Se a chance disso ser sorte é menor que 5%, rejeitamos a hipótese nula e aceitamos o achado!</p>" }
            ],
            question: "Se um estudo publica que o novo remédio parou a queda de cabelo com um Valor-p (p-value) de 0,40; nós devemos comemorar a cura?",
            answer: "Não. O p-value foi altíssimo (40%). Isso significa que, mesmo que o remédio fosse puro açúcar enlatado, havia 40% de chance de atingir essas mesmas métricas devido ao acaso da amostra. Fica sem validade estatística.",
            details: {
                subtitle: "// Para não esquecer:",
                points: ["p < 0.05 é o rei da ciência contemporânea.", "H0 defende o conservadorismo e o status-quo.", "A estatística não 'prova' cem por cento, ela afasta a dúvida razoável."]
            }
        },
        {
            id: 8,
            title: "Correlação",
            tip: "O andar de mãos dadas dos dados.",
            description: "Mede o quanto duas métricas variam juntas. Pode ser positiva (uma cresce e a outra também) ou negativa (vão em sentidos opostos).",
            topics: ["Coeficiente de Pearson (r)", "Força do Vínculo", "Causalidade"],
            topicsDetails: [
                { title: "O Coeficiente (r)", content: "<p>Varia de -1 (Correlação negativa perfeita, linha de descida) até +1 (Correlação positiva perfeita, subida juntas). r=0 é um gráfico caótico espalhado.</p>" },
                { title: "Força", content: "<p>Uma correlação de 0,9 é fortíssima. Uma de 0,2 é muito fraca, sinalizando que a variação de um não dita bem do outro fenômeno.</p>" },
                { title: "Causalidade", content: "<p>A REGRA DE OURO MUNDIAL. Só porque dois gráficos crescem idênticos não significa que A é que causou B, afinal o aumento foi obra escondida de um fator 'C'.</p>" }
            ],
            question: "Os dados de uma cidade mostraram uma correlação positiva quase perfeita (r = 0,95) entre 'Vendas de Sorvete' e 'Número de Ataques de Tubarão'. O sorvete atrai tubarões?",
            answer: "Não. Correlação não implica causalidade. Ambas sobem por causa de um fenômeno oculto 'C': o Verão/calor. Mais sorvete é vendido e mais pessoas estão nadando vulneráveis no mar.",
            details: {
                subtitle: "// Análise rápida de (r):",
                points: ["r próximo de +1: Diretamente proporcional forte.", "r próximo de -1: Inversamente proporcional forte.", "Correlações espúrias são pegadinhas clássicas na ciência."]
            }
        },
        {
            id: 9,
            title: "Regressão Linear",
            tip: "De forma resumida: O poder preditivo.",
            description: "Uma vez que achamos uma excelente correlação e temos certeza da causalidade, nós traçamos uma linha justa pela nuvem de dados para adivinhar cenários que nem testamos ainda.",
            topics: ["Equação da Reta", "Previsão Cautelosa", "Mínimos Quadrados"],
            topicsDetails: [
                { title: "Linha de Tendência", content: "<p>Também chamada de método de 'Mínimos Quadrados'. O software desenha uma reta tentando errar o mínimo possível as distâncias aos pontos reais da folha.</p>" },
                { title: "A Fórmula Y = aX + b", content: "<p>Ela cria a máquina de prever. Se você quer saber o resultado em Y quando botar X, basta olhar na reta gerada.</p>" },
                { title: "Extrapolação", content: "<p>Prever no meio dos seus dados é ótimo (interpolação). Prever para valores 10x maiores que os originais testados (extrapolar) frequentemente falha miseravelmente no mundo físico.</p>" }
            ],
            question: "A regressão linear da produção de algodão versus quantidade de adubo gerou uma linha infinita reta para o céu. Se você colocar 500 toneladas de adubo haverá colheita infinita?",
            answer: "Claro que não. Os modelos de Regressão Linear Simples só se sustentam dentro do arco ou próximo do alcance do que foi investigado (A Interpolação). Valores exóticos tendem deprimir em biologia pura ou causar toxidade.",
            details: {
                subtitle: "// Como interpretar:",
                points: ["Regressão gera fórmulas matemáticas pro futuro.", "Usado para prever faturamento de vendas ou crescimento tumoral."]
            }
        },
        {
            id: 10,
            title: "Intervalos de Confiança",
            tip: "O balanço que abriga a precisão.",
            description: "Nenhuma amostra acerta perfeitamente a população no cravo da mosca. A melhor saída em vez de dizer 'A média é 5', é dizer 'Temos absoluta convicção de que esse trecho abriga a média verdadeira entre o ponto X e Y'.",
            topics: ["Margem de Erro", "Nível Prometido", "Interpretando"],
            topicsDetails: [
                { title: "Margem de Erro", content: "<p>Aquilo que você vê nas eleições 'Dois pontos percentuais para mais ou para menos', aquilo ali delimita o abraço da incerteza.</p>" },
                { title: "Nível de Confiança", content: "<p>A praxe da ciência é usar 95%. Isso diz que se rodarmos esse estudo do zero 100 vezes, calculando e isolando as amostras sempre; ao redor de 95 delas irão engolir o real parâmetro invisível.</p>" },
                { title: "A precisão", content: "<p>Quanto maior a Amostra investigada, mais 'fino' e enxuto fica esse intervalo (A precisão aumenta!).</p>" }
            ],
            question: "Uma pesquisa atesta aprovação de remédio em 80% (com Intervalo 95% variando de [78% a 82%]). Quantos por cento de chance esse intervalo engloba o dado real da massa global?",
            answer: "Ele confere confiabilidade de que o procedimento abriga o dado verdadeiro numa proporção estipulada em 95 entre cada 100 montagens deste tipo específico de ensaio e coletas amostrais.",
            details: {
                subtitle: "// Pilares Científicos práticos:",
                points: ["Médias sozinhas são mentirosas vazias sem margem de erro revelada.", "Tamanho Amostral enxuga o pavor ou largura da incerteza."]
            }
        }
    ]
};
