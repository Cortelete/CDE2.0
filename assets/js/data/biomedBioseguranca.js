export const biomedBioseguranca = {
    title: "Biossegurança",
    theme: "purple",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="mx-auto mb-4"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>`,
    summary: "Medidas para prevenir, controlar e eliminar riscos de atividades que possam comprometer a saúde humana, animal e o meio ambiente.",
    cards: [
        {
            id: 1,
            title: "Conceitos Essenciais",
            tip: "Segurança para quem pesquisa, cuida e vive.",
            description: "A Biossegurança é o conjunto de ações voltadas para a prevenção, minimização ou eliminação de riscos na pesquisa, produção, ensino e prestação de serviços na saúde.",
            topics: ["Definição", "Objetivo", "Legislação (CTNBio)"],
            topicsDetails: [
                { title: "Definição", content: "<p>Vai além de usar luvas. Trata-se de processos, arquitetura laboratorial, descarte final de lixo infectante e leis trabalhistas de controle de periculosidade biológica.</p>" },
                { title: "Objetivo", content: "<p>Criar uma verdadeira barreira entre o agente nocivo patológico externo da lâmina de vidro para não atacar quem trabalha com ele e não causar epidemias aos habitantes em torno do local lixiviado do solo e tubulações.</p>" },
                { title: "CTNBio", content: "<p>Comissão Técnica Nacional de Biossegurança. Vinculada ao Ministério de C&T, prestando apoio e liberação estrita técnica governamental sobre os patógenos importados OGM (Transgênicos) em toda território na lei.</p>" }
            ],
            question: "Quem é o primeiro indivíduo alvo da proteção das normativas na pirâmide da Biossegurança laboratorial analítica?",
            answer: "O Trabalhador Laboratorial Profissional / Acadêmico, pois este indivíduo lida com os fatores altamente concentrados da ameaça e tem de ter saúde resfolegada primeiro para que o patógeno, através dele, não se espalhe para as equipes e meio externo num contágio cruzado no ônibus da comunidade.",
            details: {
                subtitle: "// Referências:",
                points: ["Norma Regulamentadora 32 (NR-32): Saúde e Segurança do trabalhador.", "Lei de Biossegurança Nacional."]
            }
        },
        {
            id: 2,
            title: "Simbolismo e Placas de Riscos",
            tip: "Cores que salvam a vida numa piscada.",
            description: "Existem os Grupos Básicos na categorização de que tipo perigosos e invisível o analista pode esbarrar dentro de um prédio de análises.",
            topics: ["Físicos e Químicos", "Biológicos", "Ergonômicos e Acidentes"],
            topicsDetails: [
                { title: "Risco Químico", content: "<p>Na identificação padronizada mundialmente é o Risco Vermelho num laboratório. Venenos, ácidos inflamáveis e formal, representam queimar as vias ou intoxicações hepáticas.</p>" },
                { title: "Risco Físico", content: "<p>O risco Verde. Representado grandentemente por barulhos, temperatura (crio ou autoclaves gigantes), umidade ou a principal: As Radiações na área de Raios-X da saúde biológica humana ou Césio.</p>" },
                { title: "Risco Biológico", content: "<p>A mais presente e perigosa na grade. Risco de coloração Marrom; o logotipo mundial da biosegurança com três fatias giratórias. Causado especificamente por microrgamismos patogênicos e materiais corporais com viabilidade genética infeccional. </p>" }
            ],
            question: "Como o símbolo icônico universal de alerta para Risco de Agentes Biológicos é descrito ou como identificar sua etiquetação num frasco num descarte perigoso amarelado?",
            answer: "É o símbolo composto de três circunferências sobrepostas que lembram elos ou lâminas entrecortadas sobre um círculo menor num layout escuro sobre vermelho/amarelo. É uma cor internacionalmente reconhecida pela OMS e deve vir alertado estampada nos sacos leitosos grandes de descarte hospitalar patológicos do SUS.",
            details: {
                subtitle: "// Os demais Grupos:",
                points: ["Risco Amarelo: Risco Ergonômico (Problemas de coluna ou pressão de postura e do estresse do esforço).", "Risco Azul: Acidentes em si puramente."]
            }
        },
        {
            id: 3,
            title: "Equipamentos de Proteção Individual (EPI)",
            tip: "A primeira e última barreira direta contra a contaminação orgânica.",
            description: "Regulados estritamente na biossegurança. O principal conceito legal na saúde brasileira do trabalho dita que é de ordem obrigacionista da infraestrutura do EMPREGADOR providenciar sem custo algum da clínica.",
            topics: ["Jalecos", "Luvas e Óculos", "Proteção Respiratória (Máscaras)"],
            topicsDetails: [
                { title: "O Jaleco (Aventa)", content: "<p>Nunca saia para a rua, para refeitórios do hospital, elevadores não internos com a proteção jaleco no corpo! Ele deve possuir as mangas longelíneas ajustadas, fecho até gargalo no pescoço ser da base inteiramente no branco sem alastramento da contaminação do ambiente clínico da vida pessoal ou cama casa da gente no tecido absorvido.</p>" },
                { title: "Procedimentos do Calçar", content: "<p>Com as Luvas: calçadas a nível alto do pulso de uso apenas perante e somente do exato instante e área em que estiver no ato da manobra da macula infeccional e devassidão. Remover pro o revés para se autodigesta com vírus aprisionado ali no dedo para joga para fora num caixote contaminado sem contaminar pálpebras, puxador ou celular com o óleo plástico.</p>" },
                { title: "As N95 / PFF2", content: "<p>Filtram os ar e exsudatos respiratórios. O uso com as faces das orelhas sem barbas, os filtros particulados servem como estanque estanque no contato aéro-tubercoloso, as N95 protegem dos fatores biológicos puros espirrados sobre as micropartículas exatas do ar da gotículas viável das epidemias ou gripais fortes com aeróssois da UTI.</p>" }
            ],
            question: "Quem se ferir no laboratório ou falecer com material infeccioso biológico em horário de plantão do hospital pelo SUS com suas EPI sem o certificado de qualidade (CA) quem estará como culpado por não fiscalizar e munir as adequações do trabalhador em questão cível trabalhistas e judicialmente no Brasil fiscal?",
            answer: "A falha completa de culpa cai do poderio das gestoras e a empreseira laboratorial em chefia técnica do médico ou biomédico diretor técnico legal do estabelecimento (e na inspeção do SESMT/CIPA do Hospital); sendo responsabilidade total arcar integralmente com encargos da vida. Trabalhar sem EPI e permissiveness com isto é de falha gestória total na base técnica do trabalho legal e mortalmente negligente das esferas diretis.",
            details: {
                subtitle: "// Como cai na prova:",
                points: ["Uso do EPI é intrasferível e individual no tamanho e na limpeza.", "Sapato Fechado impermeável como obrigação perene NR-32 na bio."]
            }
        },
        {
            id: 4,
            title: "Equipamentos de Proteção Coletiva (EPC)",
            tip: "Os escudos das grandes áreas laboratoriais.",
            description: "Diferentes das luvas ou jalecos usados puramente pelo indivíduo, estes equipamentos garantem no escopo maior da sala da arquitetura em si proteção global à todos na exaustão e lavabos vitais de urgências.",
            topics: ["Capelas", "Cabines de Segurança Biológica (CSB)", "Exaustores e Chuveiro"],
            topicsDetails: [
                { title: "Chuveiro Lava-Olhos", content: "<p>Deter emergências (Ex: frasco pipeta de ácido sulfúrico explode na mesa). Possuem fluxo forte de 15 minutos em água abundantíssima para retirar escoriantes da face sem precisar mexer mãos nela; num acionamento fácil com pedal cego emergencialmente.</p>" },
                { title: "Capela de Exaustão vs CSB", content: "<p>CUIDADO na prova! A Capela Químicas é um vidro transparente potente sugador feito exclusivo de retirar ar de Voláteis Orgânicos perigosos de te machucar sem os filtrar necessariamente as chamas do tóxico inalável orgânico.</p>" },
                { title: "A estrela CSB (Biológica)", content: "<p>Você atua dentro da cúpula com micróbios. Ela possuir filtro especializado de Ar denso da OMS (Os chamados Filtros Absolutos HEPA do fluxo limpo laminar esterilizante), não sugando vento apenas como exaustor, e sim prendendo micróbios purificados antes deles saltarem contra seu fôlego ao processar soros e tecidos ou amostras do HIV das placas de petri e cepas!</p>" }
            ],
            question: "Uma análise com manuseio exaustivo do Vírus da H1N1 altíssima transmissibilidade biológica em aerosóis precisa ser feito com segurança dentro do tubo no hospital, a biomédica devia fazê-lo puramente na capela do laboratório de capela físico-química dos ácidos orgânicos abertos ou numa CSB com filtros de Fluxo Laminar do tipo HEPA Classe II especial biológico contagiante das zonas com cortinas de contenção vertical seguras?",
            answer: "Deve-se usar sem a mínima dúvida uma Cabina de Segurança Biológica (CSB) acoplado ao poderoso e crivado de poros filtro HEPA, que contém com grande maestria a expansão infectológica cruzada ao exterior da máquina esterilizando, onde a Capela Química exaustora simples esparrama toda periculosidade patogênica viral a céu aberto espalhando epidemias pelo cano nas tubulações vizinha sem controle microbiológico nenhum retido no fluxo físico do ar não fitrados.",
            details: {
                subtitle: "// Exigência:",
                points: ["O Auto-clave de Esterilização de resíduo sob vapor super aquecido tamém está sob os rigores perimetrais base da proteção coletiva a todos ali presentes laboratorialmente que evitam espalhar a sujeira dos detritos."]
            }
        },
        {
            id: 5,
            title: "Níveis de Biossegurança (NB-1 a NB-4)",
            tip: "Classes progressivas de rigidez contra patógenos.",
            description: "Os agentes patológicos variam muito em seu tamanho mortífero de riscos, os laboratórios então assumem arquiteturas especiais isolacionistas estritas, catalogada a sigla mundial NB/BSL (Biosafety Levels).",
            topics: ["NB-1 e NB-2", "NB-3", "NB-4 Máximo "],
            topicsDetails: [
                { title: "NB-1 e NB-2 (Rotineiro)", content: "<p>O 1 é nível básico de risco mínimo de laborismo didático. O nível 2 abriga a vasta dimensão das clínicas laboratorias convencionais das biópsias (Risco moderado), requerendo jaleco e uso do CSB cabine básica e descarte estéril no trato das sífilis ou coliformes nas estantes padrão hospitalar da microbiologia clínica.</p>" },
                { title: "NB-3 (Alta Contenção Aérea Tísica)", content: "<p>Manipulação aerossolizados potentes de alto contágio mortais (com cura contudo). Arquitetura blindada, com a dupla porta blindada do fluxo de pressão do corredor 'negativa' do ar (Ar só puxa para dentro aspirado jamais sopra para os refeitórios exaustor do hospital fora do hermético do HEPA filtro final na calha fechado). Exemplificando bactérias causadora na Tuberculose resistente respiratórias ou a Covid em cultivo viral avançado.</p>" },
                { title: "NB-4 (Contenção Brutal Alienígena de Morte sem Cura Certa)", content: "<p>As chamadas Instalações extremadas dos trajes de respiração e capacete astronautas engatado tubos oxigênios pressão ultra-extrema purificante hermético em complexo de banhos ácido anti-contagioso em eclusas extremados (Como as que processam ou detém no freezer amostras Ebola altístima taxa em mortandade sem chance com vacinação incerta, o risco gravísimo aos seres orgânicos sociais fora da cúpula da base biológicas ali.</p>" }
            ],
            question: "Lidar com amostras sorológicas do perigoso vírus Ebola nos exames com altíssimo índice mortal de sangue não imunizado qual é a estrita sigla arquitetônica protetiva necessária universal que laboratório detendo obrigatoriamente a ter estruturado nas alas herméticas da segurança máxima das fumaças descontaminantes pressões e filtros das zonas fechadas nos escafandro do traje humano e biológicos de risco classe 4 do patógeno?",
            answer: "Os Laboratórios Exclusivos com normatizações e credenciais absolutas do Nível NB-4 (Ou BSL-4 Nível Biosafety da contenção biosegurante máxima isolante de toda atmosfera perigosa fatal aos seres não imunizados sob táticas do fluxo extremo biológico).",
            details: {
                subtitle: "// Atenção a correlação nas provas:",
                points: ["Lembre-se: O Risco 1 requer apenas jaleco/pia comum na rotina livre geral básica sem restrição arcaica sem CSB exigências das cortinas pesadas microbiológica."]
            }
        },
        {
            id: 6,
            title: "Gestão dos Resíduos de Saúde",
            tip: "PGRSS (Onde descartar o quê).",
            description: "Plano de Gerenciamento de Resíduos de Serviços de Saúde (PGRSS). Normatizado pela ANVISA (RDC 306), classifica os tipos de lixos para descarte laboratorial e hospitalar sem acidentes ambientais e ecológicas das valas prefeituras.",
            topics: ["Grupo A (Biológico)", "Grupo B (Químicos)", "Grupo E (Perfurocortantes)"],
            topicsDetails: [
                { title: "Grupo A - Biológicos e Infecciosos", content: "<p>Sacos Plásticos BRANCOS leitosos e opacos estampando do risco biológico. Vão pra incineração ou autoclaves na esterilidade pesada (Biópsias sujas, Lâminas com secreções, Agarra de cultivo espesso, Bolsa bolsas do coágulos sujo puro).</p>" },
                { title: "Grupo E - Perfurocortantes ou Escarificadores", content: "<p>Lâminas rígidas (Agulhas contendo veias colhidas, Lâminas de vidro liso estilhaçadas do microscópicos dos corantes com ou sem sangue e tubo dos vidros finos, os bisturis). Vão obrigatoriamente estocados na caixeta duríssima blindada Amarelas de papelão resistente fixada longe do chão com alertas visível perfurante sem encostar sob compressões as agulha jogada livre dentro da bolsa mole.</p>" },
                { title: "Grupo D (Comum Sem Risco do Almoço)", content: "<p>Lixo preto doméstico sanitários. Como toalhas finas das pias e pacotinhos papelão secos da maca embalagem plásticas puras do copo plástico estéreis do esparadrapo não-sujo e refeitório sobras em alimentos normativo lixão tradicional limpo geral reciclagens ou sanitários sem secreções corpóneas e toxidades das reações laborais.</p>" }
            ],
            question: "Para esvaziar a prateleira cheia de amostras velhas, qual recipiente do descarte biosegurante correto onde vai se amarrar bem e mandar no carro ao destino para jogar num tubo contendo 50 mL de plasma e de uradas sangrentos e secreções biológicas mistas das bandejas de uma enfermaria hospital com luvas da cirurgia usada com suor pálidamente contaminado nos fluidos humanos reais do sujo viral rotineiro ali da ponta cirúrgica sem lâmina afiada ou química ácida? Nos galões grossos brancos do Grupo A das toxidades corpóreas lixeiral biomédicas estéril nas coletas rígidas contagiantes.",
            answer: "Estes devem, sob as diretrizes puras Anvisa, do lixo Infeccioso / Biológico com a rotulagem específica alocar nos sacos do Grupo A; Os grandes e forrados lixos da estampa em fundo Leitoso Branco dos padrões contagiantes nos descarte biológico infeccional com laço fechado para incineração ou esterilidade prévias a fumaças sem toque urbano comum.",
            details: {
                subtitle: "// Não caia nas pegadinhas:",
                points: ["O Grupo C é de Raio-Ativos Chumbo dos Raios perigrosos blindagens Radio-Isótopos cancerígeno. E do Grupo B químicos corrosivas solventes orgânicos dos galões do formal e reagentes analíticos e os medicamentos vencidos do antibióticos!"]
            }
        },
        {
            id: 7,
            title: "Desinfecção e Esterilização",
            tip: "Eliminating os micróbios da superfície e do metal cirúrgico.",
            description: "Para limpar não basta ter bom aspecto! É imperioso conhecer a exatidão semiótica e bioquímica da higienização.",
            topics: ["Limpeza Prévia", "Desinfecção", "Esterilização Absoluta"],
            topicsDetails: [
                { title: "Definição de Esterilização Absoluta", content: "<p>O Processo de Morte Global que consegue destruir TODAS de ponta a ponta todas e mínimas as formas das virulências vivas inclusive as dificílimas Esporos Bacterianos que se encaramucaram ali vivas ao vapor do metal ou da lâmina suja de colônias super fortes resistentes aos álcoois fáceis! (Geralmente requer uma Autoclave de vapor úmido 121 graus Celsius com fervedouros de 15 minutos pressões mortais destruidoras micro celulares, na garantia da infecção de taxa 'zero'.</p>" },
                { title: "Desinfecção Intermediárias", content: "<p>Limpeza vigorosa mais comum feitas química mente eliminadora no piso, bancadas lisas brancas ou leitos hospitalares dos doentes (Destruindo fungo, bacilos ou HIV perverso ali derramado nos fluidos do tubo nas bandejas no chão ao usa jatos Hipoclorito dosódios no Cloro Álcool gel 70 porções destruidor de capa dos fosfolipídeos que rompe e estoura ali os microrganistas periculoso dos vômitos puros na química destrutívas. Mas, os esporos não somem tão fáceis na desinfecia sem pressão da autoclava). </p>" },
                { title: "Saneantes ou Antissépticos?", content: "<p>No Corpo humano de pele e mucosas sangrando usam a substância fracas na toxicidade humana de tecido vivos do machucado ou da mão, lavando assim a antissepsia orgânica de pele de feridas, usando ex (IodoPovidine, clorexidina degermante). Já em Macas plásticos paredes inertes mesas chão do laboratório jogasse químico rudes destrutivos do Saneante Limpol cloro concentrado em desinfecões fortes do plástico sujo e do aço cirúrgico da pia pesadas biosecurites!.</p>" }
            ],
            question: "Aplicar uma poção no esfregão ao usar e embebeçar puramente do Hipoclorito de Sódio agressivo a 1% na concentração de um chão piso branco hospitalar ou passar álcool absoluto a 70% diluindo e limpando uma maçaneta após o acidente com sangramento que caíra no assoalho da parede, constitui esterificação total do aço dos micróbios hospitalares ou de processo contínuo de eliminação virulenta na via do método de desinfecção forte das paredes ou assoalho em biossegurança da saúde microbiológica?",
            answer: "Isso constitui o processo da fortíssima limpeza de DESINFECÇÃO e Sanificação (que embora abata o 99,9 porcentual das bactérias e do vírus nos materiais, paredes do plástico e do chão ali não tem eficácia fatal técnica pra os resistentes endosporos tétanos das sujidades escondidas). Somente na pressão mortal nas cabines autoclave é que os instrumentos perfurantes atingem 100% livre esporos em Esterilização absolutista cirúrgica letal dos aparelhos internos ali postos das bactérias fortíssima cisticamente envoltadas impenetrável sem vapor super quentes térmico do ar herméticos.",
            details: {
                subtitle: "// O Mito do Álcool 100% puro forte",
                points: ["Álcool purista do tipo 99 absolutos NÃO mata bem porque seu fogo volátil do vapor gela tão rápido q nao penetra a proteína. É a água embutida diluidora que entra do Álcool tipo a 70% que carrega com calma a ação do ataque a bomba letal que desnatura o virion na água pesada lenta para aniquilar as parede da bactéria desidratante do ar celular orgânica!."]
            }
        },
        {
            id: 8,
            title: "Trabalho Infeccioso: Soros do HIV e Hepatite",
            tip: "O pesadelo do acidente com pica e agulha.",
            description: "No Laboratório clínico o sangue periférico de paciente não vêm o rótulos atestando qual contêm um HIV viável da morte ou as Hepatites B agudas.",
            topics: ["Protocolo de Barreiras Universais", "Agilidade Profilática e os Antirretrovirais", "Lavagem Corretas"],
            topicsDetails: [
                { title: "Barreiras e as Precauções Padrões Mundiais Unidas", content: "<p>O Biomédico na coleta NÃO deve tratar quem assume de terno ou cheira perfumado que 'parece limpo ou seguro', não há 'face limpa'. E TODOS e todo sangue deve perante a técnica rotina no leito da urgência como universalmente assumir-se TUDO COMO ALTAMENTE INFECTANTES de modo idêntico as blindagens luva EPI até sair o teste, o biomédicos usa para todas os leitos da precauções cegas globais da barreira igual da picadura em TODOS dos leitos internados.</p>" },
                { title: "Fluxo nas Perfuração dos Acidentados de Furo de Acidentes!", content: "<p>Se espeta os escarificador numa veia de SIDA e fura em seu dedo em seguimento; Não há choro da dor ou do alardio nas correria sem foco do banho; A ação magna é NÃO espremer machucados forte pois empurra os vírus da via machucada ao vasos e nervo; o primeiro ímpeto sem o pavor imediato tem lavar jatos das águas grossos abundante do exsudato pávido com muito sabão comum esfregando e retirando com abundância aquosa jorrado na vasija pra fora dilutivo da virulências o sangue antes da enfermaria correr profiláxicos do PEP da virologia aguda nas em 2 horas dos ataques contagiantes em hospitais na infectologistas PEP e CAT.</p>" },
                { title: "Soro da Hepatite B Virologia Brutalidade Contagaiosas do acidentes", content: "<p>Sabia? Em seringadas das picadas agudamente em acidentes com gotículas sorológicas biológicas diretas, o virion selvagem da hepatites das Cepa VHB infectante das agulhas possuem brutal e avassaladores mais altíssa chance letal em transmimento e da viabilidade celular da resiliência contagiantes em contato laboratorial com você muito assustador mais das fácil pica do que a as fracassadas cepas fragíveis do vírus SIDA no ar da AIDS secas mortas no vidro inerte logo na resseca que tem em morte em minuto. É primordial que laboratorial não adentrem das suas coletas no hospital se do esquema vacinal triádicas do seu anti-HBS sem títulos defesas dos vírus B do fígado ausentes e nulas no sangue laboral legal das regras hospital.",
                }
            ],
            question: "Ao adentrar nos acidentes onde da ferida suja que as gotinhas acidentais virais esparrama acidental de sangue recém extraído suspeitoso altamente virulentos na pele ou cutículas das mucosas num jaleca exposta e no punção derme do auxiliar das coletas qual é o primeiríssima mais urgencial vital atitude de controle em fluxos biomédicos na assepsias com ferimento?",
            answer: "A Primeira Atitude não é do alardeio desesperos e de corre nos prontuários para os médicos da sala, e sim ir de forma certeira da pia da calha torrencial jorrando o jato abundante águas faturadas no sabão limpo lavagem vigorosa mas do que lavar contínua esfregando sem pressão dos estrangulamento feridas no vazamento desidrato purificação pra do exterior antes de ligar na ficha de atendimento em PEP em 2horas urgentes da ocupacional.",
            details: {
                subtitle: "// CAT Obrigatória",
                points: ["(Abrevidado) em CAT é A Comunicações obrigatórias de Acidente fático em Trabalho do INSS por Lei no acidente agudos! Fazer sem omissões ao doente ocultar as dores ou pânicos das vergonhas nas vigilância ocupação da segurança SESMT."]
            }
        },
        {
            id: 9,
            title: "Pipetagem e Equipamentos Manuais",
            tip: "Biosegurança do laborista contra a aerossalidade dos frascos rotineiros nos pipetares do analise do líquidos contaminantes da bactéria.",
            description: "Pipetar com a boca (sugar do tubo nos lábios os fluídos ácidos com saliva ou bactérias vivas dos doente da bactereoscopia na urina, como era de cultura em século passado macabra do erro laborista). Regras duras proibitivos absolutas na biossegurança clínica hoje sobre manipula do vidros das vidrarias afiadas de fluidos no laboratório automatizado da bancadas das pipetas nas pipetadores automatizadas Pera-sucções dos dedos do EPI luvas.",
            topics: ["A Pipetagem Seguras Bucal vs do Automáticas Mecanismos", "Manuseios de Centrifugas do Soros Tuberculose no Aerossol Rotação.", "Organização na Bancadas."],
            topicsDetails: [
                { title: "As Micropipetadoras Pústulas Descarte Lixeira Amarelas.", content: "<p>Os descartes de ponteirinhas amarelados ou do azuis plásticas descartável nas automati pipeta usa numa sucção e ejeção com ejetores das molas, NÃO as ejetam e atiram voando pelo vento na lixeiras solta para pingar, suja em aproximação do descarte firme cônico plástico duro pra pontas lixas!." },
                { title: "Centrifiguação e o Aerossol Mortal Silêncio.", content: "<p>Ao botar no centrifugador os tubinhos soltos na balança num eixo errôneo e vibrante balanço desigual num frasco do Tuberculoso soro da peste se arrebentando estilhaços espalhanfo na rampa interna rodada 5000G na rotação violente em vácuos! Se não do frear brusco, as poeiral ar viral (Os chamadas névoa virótica infeciosa minúscula gotinha aerossolizada das bactéria em névoas invisíveis em fuga pelas frincha de tampa na respiração alheia e matando o operadoras sala em tuberculoses mortais letais invisivel das gotícula flutuante)!" },
                { title: "Regras do Limpo x Sujo na Bandeija em Bancada na Área das Zonas da Biossegurança.", content: "<p>ZONAS SEPARATIVAS em mesa: Todo processal começa dos material menos infectadas na área LIMPAS em rotinas rumo a zonas mais suja patológica SÓLIDA dos tubos urinas/fezes nas ZONAS SUJAS cruzando não. As folhas da receituário brancas os prontuários dos SUS lápis papel canetas dos doutor do biomédicos NEVER! NUNCA ficam mesclado em contínuo e tocados na mesma mão nas luva molhadas sangue da zonas cruciada em cruzamento de mesa puras da biossegurança sem jaleco nas laudas laudos!" }
            ],
            question: "Por que se torna proibído perante legislação bio nos hospitais hoje em laboratórios biológicos e perigoso das clínicas usar da pipetagem do método antigo e fatal do 'chupar frasco na sucções oral de líquidos bucal nas pipetas de vidro das pontas afiadas antigamente com pulmões em força puxadas das amostras da seringas reagentes das química periculosas urínicas ou coliformes das diluição fezes de analítico na biosegurança dos exames e do sangue vivo dos pacientes?'",
            answer: "Pipetar oralmente os fluidos é terminantemente banido pelo assopro dos pulmoēs e os escorregos engasgos que levam do laborista nas suas laringes de glotes e mucosas à ingestão acidentados letais tóxicas ou bacterêmica fatal das sepses dos soros pacientes mortos e vírus ou queimadura forte gástricas estomacal corrosivos severos se chupar na falha em milímetros ácidos e fluidos perversos do ser em digestórios em tubos perigosos orgânicos. Apenas do método de pipetador bulbos borrachas e pipetador automatas elétricos das engrenagens do polegares mecânico é viável pela barreira de luvas à saúde.",
            details: {
                subtitle: "// Como agir no tubo espirrado:",
                points: ["Quebra em tubos na tampa estilhaços centrífugas ou do sangue centrifugados em névoa rodantes de alta velocida do soros não devem abertas rápido por aerossóis contagiantes! Fechar herméticas espera abater assentada micro partículas das tampa de metal por seguras 30 da minutos mortas pesada descer antes no fundo, depois nas desinfecção limpa pesada nas conchas aço lixos."]
            }
        },
        {
            id: 10,
            title: "Lavagem das Mãos Corretas Clínicos e Normativa Universal na Saídas Plenas das Infecção",
            tip: "O Simples da Invenção da água sabão de Ignaz Semmelweis - O que mudou e salvou das Mortes",
            description: "No Laboratório em Hospitais e a bio-análise com e sem luva; o pilar gigantesco número um e pilar fundadores da contençāo das virologia hospitalares em todos níveis bioséculos sem medicação cara, e a mecânicas destruição mais eficaz de infecções do cruza da bactérias da ala a outra ali das enfermaria UTIS da vida. A fricção das águas na sabonete em torneios dos dedos.",
            topics: ["Quando fazer o ato rotina das limpezas das pias?", "O Movimento Esfrega e Das Fricções da Microbiologia Cutâneas transitórias", "Sabonetes do Lquidos vs em barra das Antissepsias Corretas das Biossegurança"],
            topicsDetails: [
                { title: "Os Monumental '5 Momentos Críticos de Mão da OMS'", content: "<p>Nas práticas das saúde, o Biomédicos não deve se encostar; 1) Antes do toque na macas/doente nas coleta. 2) Antes da rotina nas agulha das assépsia ou manipula os tubo limpos. 3) APÓS as luvas tirarem sangue das secreções na sujeira dos fluidos perigo viáveis infecção contágio. 4) APÓS o toques finais da pele dele ali pacientes. e 5) Na saídas nas encosta nos leitos maca e do mobiliário quarto das bancada das mesas!." },
                { title: "Os Detalhes Perigosa Ignorada no Lavado Das Frestas Dedo Oculta", content: "<p>A microbiota do sujo cruzada mortes (Bactérias multi resistente hospitalar nas CTI de Klebsiella mortal) esconderijos pavorosos que habitam; E não a palma da plana mãos mas abarcados embaixo nos escuros rinhões de unha cravada da longas mulher das anel anéis de bodas adornos ali dos pulsos em alianças ali que impede antisséptico matar abrigando o foco em colónias do pus." },
                { title: "Os Adornos Ouro - Proíbido de Vez", content: "<p>NR-32 norma estrita máxima da fiscalizações: O adorno 'Brincos do caimentos compridos, Corrente Colarinho pingentes grande, os Relógios dos punho molhados esporos suor no couro pano as tramas e da Aliança puras lisas de metal ali apertada.' SÃO VEÍCULO de fômite fomites (Lixo condutor cruzado inerte sujo morto do material que passa germes da UTI pro lixo de fora!). Adornos Zero em áreas das biossegurança clínica jalecos manga justa da mãos no hospital das saúde e exames! 'Sem penduricalhos virais mortais na pele'."}
            ],
            question: "Posso utilizar nas minha atividade dos biomédicos na coletas laboratório com o anel em aliança em pura lisa fininha de Ouros e um reloginho das borrachas lisas simples fininha ou pequenos anéis das fardas em hospitais dentro usando as luvas do latex grandes brancas pra blindar tudo ali por baixo na lei de biossegurança protetorias no Brasil pela NR-32 para conter risco acidental infecção com os pacientes na vida cruzada laboratorial no serviço análises de infectante da áreas na NR trinta-duas da biosegurança legal hospital brasileiro?",
            answer: "Não! Em hipotese nenhuma ou flexibilização as normativas rígidas das auditorias legais fiscal nas hospitais do NR-32 condena o Zero! do Adornos!! Qualquer tipos puramente de Adornos em aliança fininha casamentos dos joias puras dos pulsos lisas até os mais limpos relógio das braços devem retirar pro bolso guardados; Visto não poder esterilização purar ou escorrer ali do suor a mão ali dos pulsos nas lavas mãos perfeitas na pele escondidos embaixo e servido as bactérias sujas hospitalar superesistententes ali se aninhando em proteção colónias escondida mortífera no ouros dos leitos ao paciente sem o lava asfético.",
            details: {
                subtitle: "// Finalização das Normas:",
                points: ["O Sabão usado em bio não se usa nos tijolos nas barras que mela as em poças das águas com bactérias em mofo esporos nos banheiros, e sim nas dispensador de espumas dos frascos fluídos pump nas cotoveladas líquidos sem contatcto mecânica alheia cruzadas de apertos de mãos esporadicas no fluxo bio higiênicos seguros do laboróto rio clínico de bancada!"]
            }
        }
    ]
};
