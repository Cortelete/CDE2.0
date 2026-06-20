export const matCalculo = {
    title: "Cálculo Diferencial e Integral",
    theme: "red",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="mx-auto mb-4"><path d="M4 22h14a2 2 0 0 0 2-2V7.5L14.5 2H6a2 2 0 0 0-2 2v4"/><polyline points="14 2 14 8 20 8"/><path d="M2 15h10"/><path d="m9 18 3-3-3-3"/></svg>`,
    summary: "As bases do cálculo diferencial e integral para desenvolvimento do raciocínio analítico e suas aplicações em taxas de variação e áreas.",
    cards: [
        {
            id: 1,
            title: "Limites",
            tip: "O que acontece quando você se aproxima muito (mas não toca).",
            description: "O limite estuda o comportamento de uma função quando sua variável se aproxima de um valor específico, sendo a base fundamental para a lógica por trás de derivadas e integrais.",
            topics: ["Aproximação", "Continuidade", "Indeterminações"],
            topicsDetails: [
                { title: "Aproximação", content: "<p>A ideia não é calcular a função *no* ponto, mas perceber a tendência do seu valor próximo a esse ponto.</p>" },
                { title: "Continuidade", content: "<p>Uma função é contínua em um ponto se o limite da função enquanto a variável se aproxima do ponto é igual ao valor da própria função.</p>" },
                { title: "Indeterminações", content: "<p>Casos como zero dividido por zero não significam que o limite não existe. Exige-se fatoração ou aplicação de L'Hôpital para avaliá-los.</p>" }
            ],
            question: "Para o cálculo ter sucesso, é obrigatório que a função esteja definida exatamente naquele ponto específico ao calcular o limite?",
            answer: "Não. O limite está interessado apenas em prever os valores enquanto chega *perto* do ponto. A função estar ou não definida no alvo exato não altera a existência ou o valor do limite.",
            details: {
                subtitle: "// Pontos focais dos limites:",
                points: [
                    "Tendência de aproximação.",
                    "Análise em furos de gráficos.",
                    "Base das assíntotas."
                ]
            }
        },
        {
            id: 2,
            title: "Derivadas",
            tip: "O estudo das taxas de variação instantânea.",
            description: "Derivadas calculam como uma função muda em um instante preciso. É como o velocímetro do seu carro, que mostra a taxa de mudança da posição exatamente naquele segundo.",
            topics: ["Taxa de Variação", "Reta Tangente", "Regras Práticas"],
            topicsDetails: [
                { title: "Taxa de Variação", content: "<p>Mede a sensibilidade de mudança do valor da função na saída em relação à variável de entrada.</p>" },
                { title: "Reta Tangente", content: "<p>Geometricamente, a derivada corresponde à inclinação ou coeficiente angular da reta tangente à curva num ponto dado.</p>" },
                { title: "Regras Práticas", content: "<p>Uso de fórmulas (como Regra do Tombo, Regra da Cadeia e Regra do Produto) para evitar ter que derivar os problemas por limites extensos a cada vez.</p>" }
            ],
            question: "Qual o significado de encontrar que a derivada (velocidade) num momento é igual a zero (0)?",
            answer: "Isso indica uma taxa de variação nula. Geometricamente significa que a reta tangente é perfeitamente horizontal. Frequentemente isso sinaliza um ponto de máximo, os de mínimo da função, ou o momentâneo repouso do trajeto.",
            details: {
                subtitle: "// Fundamentos das derivadas:",
                points: [
                    "Aceleração, variação populacional, crescimento.",
                    "Coeficiente angular da reta tangente.",
                    "Regra do tombo clássico (x² -> 2x)."
                ]
            }
        },
        {
            id: 3,
            title: "Integrais",
            tip: "O cálculo de áreas sob a curva.",
            description: "De certa forma, é o oposto da derivada (antiderivada). A Integral soma valores infinitesimalmente pequenos e é usada comumente para calcular áreas e volumes complexos.",
            topics: ["Integral Definida", "Integral Indefinida", "Teorema Fundamental"],
            topicsDetails: [
                { title: "Definida", content: "<p>Possui limites superior e inferior (um ponto inicial e final) e retorna um resultado contendo um valor numérico fixo (uma área quantitativa).</p>" },
                { title: "Indefinida", content: "<p>Não possui limites. Retorna não um número, mas sim uma família de funções (acrescentando a constante de integração '+ C').</p>" },
                { title: "Teorema Fundamental do Cálculo", content: "<p>É a ponte que vincula o cálculo de áreas por integrais através da antiderivada da função.</p>" }
            ],
            question: "Por que adicionamos o '+ C' (Constante) ao resolver uma integral indefinida?",
            answer: "Porque a derivada de qualquer constante é zero. Sendo a integral uma antiderivada, perdemos essa informação de 'altura inicial'. Adicionar o C garante que não esquecemos de todas as infinitas funções originais possíveis.",
            details: {
                subtitle: "// Principais tópicos sobre integrais:",
                points: [
                    "Soma de fatias microscópicas.",
                    "Operação inversa à derivada.",
                    "Utilizada no cálculo de áreas entre curvas e no Teorema do Trabalho e Energia na física."
                ]
            }
        },
        {
            id: 4,
            title: "Aplicações da Derivada",
            tip: "Otimizando a realidade.",
            description: "A derivada não é apenas um cálculo abstrato. Ela é usada em engenharia, economia e física para encontrar o melhor cenário possível: máximos lucros, mínimos desperdícios e muito mais.",
            topics: ["Otimização", "Taxa Relacionada", "Análise Marginal"],
            topicsDetails: [
                { title: "Otimização", content: "<p>Encontrar o valor máximo ou mínimo de uma função. Por exemplo, minimizar o custo de material para construir uma caixa com um determinado volume.</p>" },
                { title: "Taxa Relacionada", content: "<p>Como a taxa de mudança de uma variável afeta a taxa de mudança de outra. (Ex: se um balão estiver enchendo, qual a taxa de aumento do raio em relação ao volume).</p>" },
                { title: "Economia", content: "<p>Na economia, a derivada informa o custo marginal ou a receita marginal, facilitando a tomada de decisões na produção.</p>" }
            ],
            question: "Em uma aplicação prática para minimizar custos (otimização), qual é o primeiro passo para encontrar os pontos potenciais de custo mínimo numa função de custo C(x)?",
            answer: "O primeiro passo é encontrar a primeira derivada da função C'(x) e igualá-la a zero. Os valores resultantes são chamados de pontos críticos.",
            details: {
                subtitle: "// Dicas para Otimização:",
                points: ["Identifique a função a otimizar.", "Encontre a restrição do problema.", "Iguale a primeira derivada a zero."]
            }
        },
        {
            id: 5,
            title: "A Regra da Cadeia",
            tip: "A derivada de uma função composta.",
            description: "A Regra da Cadeia permite derivar funções formadas por outras funções contidas dentro delas, como as 'camadas de uma cebola'. É a técnica de derivação mais importante do cálculo.",
            topics: ["Conceito", "Fórmula", "Exemplo Prático"],
            topicsDetails: [
                { title: "Conceito Central", content: "<p>Você deriva a de 'fora' mantendo o recheio intacto, e depois multiplica pela derivada do 'recheio' (a de dentro).</p>" },
                { title: "Fórmula", content: "<p>Se y = f(g(x)), então y' = f'(g(x)) * g'(x).</p>" },
                { title: "Múltiplas Camadas", content: "<p>A regra se estende infinitamente. Se houver 3 funções (uma dentro da outra), você aplica a regra sucessivamente.</p>" }
            ],
            question: "Como você derivaria a função f(x) = sen(3x)?",
            answer: "A função de fora é o seno, e a de dentro é 3x. Derivando de fora (cosseno) mantendo a de dentro: cos(3x). Multiplicando pela derivada de dentro (3). Resultado: 3 * cos(3x).",
            details: {
                subtitle: "// Erros Comuns:",
                points: ["Esquecer de multiplicar pela taxa interna.", "Derivar o 'dentro' e substituir. Não! A função de fora envolve a função de dentro inalterada."]
            }
        },
        {
            id: 6,
            title: "Integração por Substituição",
            tip: "Desfazendo a Regra da Cadeia.",
            description: "Assim como a Regra da Cadeia é essencial na derivação elaborada, o método da substituição (Substituição por U) é o truque para reverter esse fato durante a integração.",
            topics: ["A Escolha de U", "A Diferencial du", "Transformação"],
            topicsDetails: [
                { title: "Escolha do 'u'", content: "<p>O segredo é escolher uma parte da função original para ser o 'u', geralmente a parte que está mais 'escondida' (dentro da raiz, no expoente, no denominador).</p>" },
                { title: "Buscando o 'du'", content: "<p>A derivada ideal do seu 'u' escolhido (o 'du') tem que estar presente no restante da equação (a menos de uma constante).</p>" },
                { title: "O Salto", content: "<p>Ao substituir, a integral complexa que estava em 'x' se transforma numa integral puramente em 'u' extremamente simples de resolver nos métodos tradicionais.</p>" }
            ],
            question: "Ao integrar ∫ 2x * cos(x²) dx, quem deve ser o ser o candidato perfeito para 'u' e por quê?",
            answer: "O melhor candidato para 'u' é x². Porque ele está numa posição interna do cosseno, e o mais importante, sua derivada (2x) aparece certinho multiplicando o restante da expressão, permitindo substituir '2x dx' por 'du'.",
            details: {
                subtitle: "// Macetes práticos:",
                points: ["Sempre busque a parte 'mais feia'.", "Verifique mentalmente se a derivada dela aparece jogada do lado de fora.", "Não esqueça de voltar o 'u' para o valor original depois de integrar!"]
            }
        },
        {
            id: 7,
            title: "Integração por Partes",
            tip: "Desfazendo a Regra do Produto.",
            description: "Quando duas funções completamente não relacionadas se multiplicam, a substituição falha. Eis que entra a Integração por Partes, baseada na regra do produto de derivadas.",
            topics: ["Fórmula", "Regra LIATE", "Uso em Cadeia"],
            topicsDetails: [
                { title: "A Fórmula Mãe", content: "<p>∫ u dv = u*v - ∫ v du. Basicamente troca o foco de qual função será integrada e qual será derivada na equação.</p>" },
                { title: "O Macete LIATE", content: "<p>Regra de Ouro para escolher quem será o 'u' (Logarítmica, Inversa trigonométrica, Algébrica, Trigonométrica, Exponencial).</p>" },
                { title: "Repetição", content: "<p>Existem integrais onde a aplicação do método cai numa nova equação por partes. E você aplica duas, três vezes ou usa o formato tubular.</p>" }
            ],
            question: "Segundo a regra LIATE, se você precisa integrar a função x * ln(x), quem você escolhe para ser 'u', a função algébrica (x) ou a logarítmica (ln)?",
            answer: "A Regra aponta o L (Logaritmo) recebendo a prioridade sobre o A (Algébrica). Em termos práticos o u é sempre a função mais 'chata' de integrar mas fácil de derivar: O logaritmo ('ln').",
            details: {
                subtitle: "// Pilares do método:",
                points: ["LIATE ajuda na escolha de quem é o 'u'.", "O que sobrou obrigatoriamente será o 'dv'.", "O seu ∫ v du da resposta TEM que ficar mais fácil que a operação original!"]
            }
        },
        {
            id: 8,
            title: "Limites no Infinito",
            tip: "O comportamento a longo prazo.",
            description: "Os Limites que tendem ao infinito (x → ∞) não falam sobre aproximações pontuais pequenas, mas tentam prever que fim leva a equação no longo prazo de escala de um gráfico sem limites.",
            topics: ["Assíntotas", "Grau do Polinômio", "Convergência"],
            topicsDetails: [
                { title: "Assíntotas Horizontais", content: "<p>Correspondem diretamente resultado do limite quando 'x' tende tanto pra direita quanto para a esquerda (ao infinito).</p>" },
                { title: "O truque principal", content: "<p>Numa divisão de dois grandes polinômios avaliando infinito, o de maior potência ditará a regra. Você divide os termos todos do numerador e denominador pelo termo de maior poder contido em 'x'.</p>" },
                { title: "Decisão Numérica", content: "<p>Se o expoente de cima é maior = o gráfico escapa para infinito. Se for menor = colapsa para o zero (0). Se empata = avalie pelas constantes da base dessas potencias ativadas.</p>" }
            ],
            question: "Ao avaliar um limite com limite tendendo ao infinito da fração de polinômios: (3x² + 5x) dividido por (x² - 2) ; qual seria o resultado?",
            answer: "O resultado seria 3. Como a maior potência em cima (x²) e embaixo (x²) e ambas têm o mesmo grau, o limite no infinito será apenas a proporção de seus coeficientes principais: 3 dividido por 1, então o resultado global a longo prazo é 3.",
            details: {
                subtitle: "// Entendendo escalas longas:",
                points: ["Comportamento termodinâmico usa esse limite.", "Crescimento Exponencial supera polinômios.", "Zero nunca divide os Infinitos de forma simples."]
            }
        },
        {
            id: 9,
            title: "Máximos e Mínimos",
            tip: "Encontrando os picos e vales.",
            description: "No estudo das derivadas de primeira e segunda ordem está contida a capacidade de esboçar picos e fundos de vales num gráfico de curvas muito dinâmicas.",
            topics: ["Pontos Críticos", "Teste da 1ª Derivada", "Teste da 2ª Derivada"],
            topicsDetails: [
                { title: "Critérios de Crise", content: "<p>Os pontos que você encontrou igualando a F'(x) em 0 são apenas 'suspeitos'. Eles podem ser Máximos, podem ser Mínimos ou mera sela transitória.</p>" },
                { title: "Teste Visível", content: "<p>Avaliando pontos das vizinhanças nos pontos Críticos da primeira Derivada. Se muda de Positivo (crescia) a Negativo (passa a cair), isso é o desenho vivo de um 'Máximo' no gráfico.</p>" },
                { title: "O Filtro Rápido", content: "<p>A segunda Derivada fala da Concavidade do Gráfico (A 'boca' está pra cima ou pra baixo). Um Máximo vive com a boca pra baixo e um Mínimo com boca pra cima.</p>" }
            ],
            question: "Encontrei um ponto crítico onde F'(c) = 0. Depois calculei nesse ponto a Segunda Derivada F''(c) e o resultado dela foi Positivo (+). O que existe nesse lugar e qual sua figura associada?",
            answer: "Existe um de ponto de Mínimo Local nesse valor. A Segunda derivada Positiva indica 'Concavidade para Cima' (Como um sorriso na matemática visual). Sendo pra cima e o local num ápice nulo, só pode ser estritamente o fundo de poço - o Ponto Mínimo.",
            details: {
                subtitle: "// Como memorizar:",
                points: ["1º Derivada zera = Ponto no Platô.", "2º Derivada (+) = Feliz (Mínimo, tem boca curvada que sobe).", "2º Derivada (-) = Triste (Máximo, tem boca que curva p/ descer)."]
            }
        },
        {
            id: 10,
            title: "Equações Diferenciais",
            tip: "Modelando a realidade temporal.",
            description: "Constitui o apogeu de Cálculo básico, Equações que contêm derivadas (Taxas de variação) mescladas à sua função incognita. Elas calculam coisas que mudam baseadas no quanto exite hoje de mudança.",
            topics: ["Ordem das Equações", "Separáveis", "Desafios"],
            topicsDetails: [
                { title: "A Ordem da Equação", content: "<p>Descrita pela derivada mais pesada envolvida. (Se aparecer uma derivada dupla será de Ordem 2).</p>" },
                { title: "As variáveis Separadas", content: "<p>Tipo mais basilar onde é possível arrastar todo mundo 'x' num membro (como dx), e todos membros de 'y' no extremo (como dy), resolvendo as contas a partir de integrais autônomas nos lados!</p>" },
                { title: "Funções Resultantes", content: "<p>Diferente de sistemas Algébricos que acham número para 'x'. Uma equação Diferencial tenta mostrar que a resposta final é encontrar inteira Função como resposta que resolva ao enquadre.</p>" }
            ],
            question: "A variação de temperatura de um bolo ao esfriar dependendo de quão quente a temperatura na cozinha está agora pode ser modelada utilizando equações diferenciais?",
            answer: "Exatamente! Este é o caso raiz prático mais rotineiro para EDOs e engloba inclusive A Lei de Resfriamento de Newton que correlaciona um estado da substância em torno do seu ambiente fixo de entorno no traçado do tempo.",
            details: {
                subtitle: "// Onde a magia reside:",
                points: ["Circuitos elétricos.", "Mecânica dos Fluidos.", "Financiamento exponencial bancário e Epidemias."]
            }
        }
    ]
};
