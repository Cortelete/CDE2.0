export const biomedCalculo = {
    title: "Cálculo para Biomedicina",
    theme: "blue",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="mx-auto mb-4"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h6"/><path d="M8 11h8"/></svg>`,
    summary: "Conceitos matemáticos fundamentais aplicados à farmacologia, preparação de soluções e análises na biomedicina.",
    cards: [
        {
            id: 1,
            title: "Diluição de Soluções",
            tip: "C1 x V1 = C2 x V2",
            description: "No laboratório, é comum preparar soluções diluídas a partir de soluções mais concentradas, também chamadas de estoque.",
            topics: ["Concentração (C)", "Volume (V)", "Molaridade"],
            topicsDetails: [
                { title: "Fórmula Fundamental", content: "<p>A fórmula C1V1 = C2V2 diz que a concentração inicial vezes o volume inicial é igual à concentração final vezes o volume final.</p>" },
                { title: "Aplicações Práticas", content: "<p>Muito usado na preparação de reagentes, amostras de sangue e calibração de aparelhos laboratoriais.</p>" },
                { title: "Cuidados com Unidades", content: "<p>As concentrações e os volumes nos dois lados da equação devem estar sempre na mesma unidade (ex: os dois volumes em mL).</p>" }
            ],
            question: "Se você tem uma solução estoque de 10M e precisa de 100mL de uma solução a 1M, quanto da solução estoque você usa?",
            answer: "Usando C1V1=C2V2: 10 * V1 = 1 * 100 => V1 = 10mL. Você pega 10mL da solução estoque e completa com 90mL de solvente para dar os 100mL finais.",
            details: {
                subtitle: "// Dicas para cálculo de diluição:",
                points: [
                    "A massa do soluto não muda, só o volume de solvente.",
                    "Sempre converta para a mesma grandeza (mL, L, g, mg).",
                    "A fórmula C1V1 = C2V2 é sua principal ferramenta de bancada."
                ]
            }
        },
        {
            id: 2,
            title: "Proporcionalidade em Farmacologia",
            tip: "Regra de 3 salva vidas.",
            description: "Cálculos proporcionais são vitais para o ajuste de doses com base no peso do paciente ou características laboratoriais.",
            topics: ["Regra de Três", "Conversão de Medidas", "Dose por Kg"],
            topicsDetails: [
                { title: "Regra de Três", content: "<p>Método direto para relacionar valores proporcionais. Ex: Se 1 ampola (5mL) tem 50mg do remédio, quantos mL contêm 20mg?</p>" },
                { title: "Sistemas de Medida", content: "<p>Laboratórios exigem conhecimento profundo de mL vs µL, g vs mg vs µg.</p>" },
                { title: "Dose Corrigida", content: "<p>Medicamentos costumam ter prescrição de dose baseada no peso ou na superfície corporal do paciente (mg/kg).</p>" }
            ],
            question: "Um médico prescreve 15mg de medicamento por kg de um paciente que pesa 20kg. Se a ampolas têm 50mg/mL, quantos mL serão dados?",
            answer: "A dose total é 15mg * 20kg = 300mg. Como 1 mL tem 50mg, por regra de 3: 1mL - 50mg ; X mL - 300mg. X = 300/50 = 6 mL.",
            details: {
                subtitle: "// Fundamentos da proporcionalidade:",
                points: [
                    "Confirme a concentração que você tem disponível (ex: mg/mL).",
                    "Calcule a dose total necessária.",
                    "Ache o volume necessário via Regra de Três."
                ]
            }
        },
        {
            id: 3,
            title: "Logaritmo e pH",
            tip: "A força ácida e básica explicada.",
            description: "As reações biológicas e formulações químicas exigem que cálculos logarítmicos sejam usados, especialmente para encontrar o pH de uma solução.",
            topics: ["O que é pH", "Fórmula", "Tampões"],
            topicsDetails: [
                { title: "Definição de pH", content: "<p>O pH define a acidez ou alcalinidade de uma solução e atua numa escala, geralmente de 0 a 14.</p>" },
                { title: "Fórmula Base", content: "<p>O cálculo é o logaritmo negativo da concentração de íons de hidrogênio: pH = -log[H+].</p>" },
                { title: "Sistemas Tampão", content: "<p>Equações como a de Henderson-Hasselbalch exigem o uso da base e de logaritmos para determinar pH de tecidos e amostras de sangue no laboratório.</p>" }
            ],
            question: "Se a concentração de [H+] em uma solução laboratorial é de 10⁻⁴ molar, qual o pH e a natureza da solução?",
            answer: "pH = -log(10⁻⁴) = 4. Por estar abaixo de 7, a solução possui um caráter ácido.",
            details: {
                subtitle: "// Principais utilidades:",
                points: [
                    "pH = -log[H+].",
                    "pH neutro (cerca de 7.4 para o sangue humano).",
                    "Indispensável na confecção de meios de cultura."
                ]
            }
        },
        {
            id: 4,
            title: "Conversão de Unidades",
            tip: "Múltiplos e submúltiplos do Grama e Litro.",
            description: "No laboratório, amostras variam de litros a microlitros, e de gramas a picogramas. Dominar essas conversões evita erros de dosagem graves.",
            topics: ["Micro (µ)", "Nano (n)", "Fator de 1000"],
            topicsDetails: [
                { title: "Mili para Micro", content: "<p>1 mililitro (mL) equivale a 1.000 microlitros (µL). Multiplique por mil ao descer uma ordem de grandeza associada.</p>" },
                { title: "Massa", content: "<p>1 grama (g) = 1.000 miligramas (mg) = 1.000.000 microgramas (µg).</p>" },
                { title: "Técnica Segura", content: "<p>Use notação científica para realizar saltos grandes sem perder os zeros de vista (ex: 10⁻³ para mili, 10⁻⁶ para micro).</p>" }
            ],
            question: "Uma pipeta automática está marcada para pipetar 500 µL. Quantos mL isso representa?",
            answer: "0,5 mL. Para converter de microlitros (µL) para mililitros (mL), você divide por 1000.",
            details: {
                subtitle: "// Conversões Essenciais:",
                points: ["1 L = 1000 mL", "1 mL = 1000 µL", "1 mg = 1000 µg"]
            }
        },
        {
            id: 5,
            title: "Cálculo de Molaridade",
            tip: "Mols por litro (M).",
            description: "A molaridade é a unidade de concentração mais comum na química analítica, expressa pelo número de mols de soluto por litro de solução.",
            topics: ["Fórmula da Molaridade", "Massa Molar", "Preparo Prático"],
            topicsDetails: [
                { title: "A Fórmula", content: "<p>Molaridade (M) = nº de mols (n) / Volume em litros (V).</p>" },
                { title: "Massa Molar (MM)", content: "<p>O nº de mols é obtido dividindo a massa do soluto (em gramas) pela sua massa molar (g/mol), obtida na tabela periódica.</p>" },
                { title: "Fórmula Expandida", content: "<p>M = m / (MM * V), onde m é massa, MM é massa molar e V é volume em L.</p>" }
            ],
            question: "Quantos gramas de NaCl (Massa Molar = 58,44 g/mol) são necessários para preparar 1 litro de uma solução 1M?",
            answer: "58,44 gramas. Como você precisa de 1 mol em 1 Litro, e 1 mol pesa 58,44g, basta dissolver essa massa exata em água até completar 1L.",
            details: {
                subtitle: "// Passo a passo para preparar soluções molares:",
                points: ["Anote o volume final e a Molaridade desejada.", "Encontre a Massa Molar do soluto.", "Calcule a massa em gramas e pese na balança analítica."]
            }
        },
        {
            id: 6,
            title: "Espectrofotometria",
            tip: "A Lei de Beer-Lambert.",
            description: "A medição da quantidade de luz absorvida por uma amostra (absorbância) para determinar a concentração de uma substância no sangue ou urina.",
            topics: ["Absorbância", "Lei de Beer", "Curva de Calibração"],
            topicsDetails: [
                { title: "Absorbância", content: "<p>Quanto mais concentrada a cor da amostra (após reagente), mais luz é absorvida e menos luz atravessa até o sensor.</p>" },
                { title: "Lei de Beer-Lambert", content: "<p>A = ε * l * c. (Absorbância é diretamente proporcional à concentração 'c').</p>" },
                { title: "Curva Padrão", content: "<p>Você mede a absorbância de amostras com concentração conhecida para achar o 'fator de calibração' (ou equação da reta) para amostras desconhecidas.</p>" }
            ],
            question: "Se a absorbância de uma amostra de glicose de 100 mg/dL é 0,4; qual será a concentração de um paciente cuja absorbância foi 0,8?",
            answer: "200 mg/dL. Pela Lei de Beer, a relação é diretamente proporcional. Se a absorbância dobrou (de 0,4 para 0,8), a concentração também dobra.",
            details: {
                subtitle: "// Dicas para leitura:",
                points: ["Sempre faça o 'Branco' (zerar o aparelho).", "As cubetas devem estar sem manchas ou arranhões.", "A proporcionalidade só funciona dentro do intervalo de linearidade."]
            }
        },
        {
            id: 7,
            title: "Diluição Seriada",
            tip: "O fator de diluição constante.",
            description: "Técnica feita para diluir amostras de forma progressiva e sistemática, muito usada em sorologia, microbiologia e imunologia para avaliar títulos de anticorpos.",
            topics: ["Fator de Diluição (FD)", "Série", "Título"],
            topicsDetails: [
                { title: "Fator de Diluição", content: "<p>Volume da Amostra / (Volume da Amostra + Volume de Diluente). Ex: 1mL de soro + 9mL de soro fisiológico = Fator 1:10.</p>" },
                { title: "Série", content: "<p>Ao pegar 1mL do tubo 1:10 e passar pro próximo que tem 9mL, cria-se o tubo 1:100. Depois 1:1000, 1:10.000, etc.</p>" },
                { title: "Título de Anticorpo", content: "<p>O inverso da última diluição que apresentou reação positiva (por exemplo, se positivou até 1:32, o título é 32).</p>" }
            ],
            question: "Você fez uma diluição seriada pegando amostras sucessivas usando diluições de Fator 1:2. Se o tubo 1 tem diluição 1:2, qual a diluição no tubo 4?",
            answer: "A diluição multiplica-se: Tubo 1 = 1:2. Tubo 2 = 1:4. Tubo 3 = 1:8. Tubo 4 = 1:16. (É calculado como 2ⁿ, onde n é o número do tubo).",
            details: {
                subtitle: "// Casos de uso:",
                points: ["Testes de VDRL para sífilis (1:2, 1:4, 1:8).", "Contagem de colônias bacterianas em placas de ágar.", "Redução da carga antigênica/anticorpo."]
            }
        },
        {
            id: 8,
            title: "Índices Hematimétricos",
            tip: "Avaliando as hemácias do hemograma.",
            description: "Cálculos matemáticos (VCM, HCM, CHCM) feitos a partir da contagem de hemácias, hemoglobina e hematócrito, que ajudam a classificar anemias.",
            topics: ["VCM", "HCM", "CHCM"],
            topicsDetails: [
                { title: "VCM (Volume Corpuscular Médio)", content: "<p>Tamanho da hemácia. Calculado por: (Hematócrito % / Hemácias) * 10. (Macrocítica vs Microcítica).</p>" },
                { title: "HCM (Hemoglobina Corpuscular Média)", content: "<p>Peso da hemoglobina. Calculado por: (Hemoglobina / Hemácias) * 10.</p>" },
                { title: "CHCM", content: "<p>Concentração da Hemoglobina na hemácia. Calculado por: (Hemoglobina / Hematócrito) * 100. (Normocrômica vs Hipocrômica).</p>" }
            ],
            question: "Se um paciente tem Hemoglobina de 15 g/dL e Hematócrito de 45%, qual o seu CHCM?",
            answer: "CHCM = (Hemoglobina / Hematócrito) * 100 -> (15 / 45) * 100 = 33,3%. Este valor está dentro da faixa de normocromia (31 a 36%).",
            details: {
                subtitle: "// Diagnósticos comuns via VCM e CHCM:",
                points: ["Anemia Ferropriva: Microcítica e Hipocrômica.", "Anemia Megaloblástica: Macrocítica e Normocrômica."]
            }
        },
        {
            id: 9,
            title: "Clearance Renal",
            tip: "A taxa de filtração glomerular.",
            description: "O Clearance ou 'depuração' avalia a eficiência dos rins em remover uma substância do sangue (frequentemente a creatinina) e jogá-la na urina, medido em mL/min.",
            topics: ["Fórmula", "Urina de 24h", "Cockcroft-Gault"],
            topicsDetails: [
                { title: "Fórmula Clássica", content: "<p>Clearance (C) = (U * V) / S, onde U é a concentração na Urina, V é o volume de urina por minuto e S é a concentração no Soro/Plasma.</p>" },
                { title: "Urina de 24h", content: "<p>Exige que o volume urinário (V) seja convertido para mL/minuto (dividindo o volume de 24h por 1440 minutos).</p>" },
                { title: "Equações Estimativas", content: "<p>Fórmulas como Cockcroft-Gault, MDRD ou CKD-EPI estimam a filtração apenas com a creatinina sanguínea, peso, idade e sexo, evitando a urina de 24h.</p>" }
            ],
            question: "Por que se multiplica o resultado da fórmula de Cockcroft-Gault por 0,85 se o paciente for do sexo feminino?",
            answer: "Porque as mulheres, em média, possuem menor massa muscular que os homens, o que afeta a geração basal de creatinina (derivada do músculo). O fator 0,85 ajusta esse déficit.",
            details: {
                subtitle: "// Informações práticas:",
                points: ["Usado para estagiar doença renal crônica.", "A creatinina é o marcador padrão-ouro endógeno.", "Um clearance normal varia de 90 a 120 mL/min."]
            }
        },
        {
            id: 10,
            title: "Estatística de CQ",
            tip: "Controle de Qualidade em Laboratórios.",
            description: "Cálculos vitais diários (Regras de Westgard, Gráficos de Levey-Jennings) para garantir que as máquinas do laboratório estão precisas e exatas antes de liberar laudos.",
            topics: ["Média e DP", "Coeficiente de Variação", "Erro Aleatório vs Sistemático"],
            topicsDetails: [
                { title: "Média e Desvio Padrão (DP)", content: "<p>Usa-se a corrida de um 'Soro Controle' várias vezes para definir o valor médio e o DP. O sistema traça limites toleráveis em ± 2 DP.</p>" },
                { title: "Coeficiente de Variação (CV%)", content: "<p>CV% = (DP / Média) * 100. Mostra a precisão do equipamento em porcentagem. Quanto menor (ex: < 5%), melhor a reprodutibilidade.</p>" },
                { title: "Avaliação do Gráfico", content: "<p>Se múltiplos pontos começam a fugir seguidos da média (tendência), há erro sistemático (ex: reagente vencido, lâmpada fraca).</p>" }
            ],
            question: "Um equipamento calibra o teste de colesterol e obteve Média = 200mg/dL, com Desvio Padrão (DP) = 5mg/dL. Qual é o limite superior aceitável consideranto a regra comum de +2 DP?",
            answer: "O limite superior é 210 mg/dL. Se +1 DP é 5; +2 DP é 10. Adicionando 10 à média de 200, chegamos ao limite de alerta de 210 mg/dL.",
            details: {
                subtitle: "// Regras de Controle (Westgard):",
                points: ["1_2s: Um ponto de controle fora de 2 DP (Alerta).", "1_3s: Um ponto fora de 3 DP (Rejeição imediata).", "2_2s: Dois pontos seguidos fora de 2 DP (Rejeição imediata)."]
            }
        }
    ]
};
