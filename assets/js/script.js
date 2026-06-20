/*
 * Arquivo: script.js
 * Descrição: Controller principal da aplicação Clube do Estudante.
 * VERSÃO FINAL: Lógica completa e funcional, sem omissões.
 */

// --- IMPORTAÇÃO DOS DADOS (MODEL) ---
import { studyDecks } from './data/index.js';

// --- EVENTO PRINCIPAL ---
document.addEventListener('DOMContentLoaded', () => {

    // --- SELEÇÃO DOS ELEMENTOS DO DOM (CACHE) ---
    const mainHub = document.getElementById('main-hub');
    const categoryHub = document.getElementById('category-hub');
    const categoryHubTitle = document.getElementById('category-hub-title');
    const deckSelection = document.getElementById('deck-selection');
    const backToMainHubBtn = document.getElementById('back-to-main-hub');
    
    const studyDeckView = document.getElementById('study-deck-view');
    const disciplineSelection = document.getElementById('discipline-selection');
    const modalContainer = document.getElementById('modal-container');
    const cardDeck = document.getElementById('card-deck');
    const cardCounter = document.getElementById('card-counter');
    const studyTitle = document.getElementById('study-title');
    const backToHubBtn = document.getElementById('back-to-hub');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const prevBtnMobile = document.getElementById('prev-btn-mobile');
    const nextBtnMobile = document.getElementById('next-btn-mobile');
    const cardCounterMobile = document.getElementById('card-counter-mobile');
    const readmeBtn = document.getElementById('open-readme-btn');

    // --- ESTADO DA APLICAÇÃO ---
    let currentDiscipline = null;
    let currentDeckKey = null;
    let currentIndex = 0;

    // =================================================================
    // --- GRUPO DE DADOS E RENDERIZAÇÃO ---
    // =================================================================

    function getGroupedData() {
        const grouped = {};
        for (const key in studyDecks) {
            const deck = studyDecks[key];
            const disc = deck.discipline || 'Outros';
            const cat = deck.category || 'Geral';
            
            if (!grouped[disc]) {
                grouped[disc] = {};
            }
            if (!grouped[disc][cat]) {
                grouped[disc][cat] = [];
            }
            grouped[disc][cat].push({ key, deck });
        }
        return grouped;
    }

    function renderDisciplineCards() {
        disciplineSelection.innerHTML = '';
        const groupedDecks = getGroupedData();
        
        // Define an icon or color class for disciplines
        const disciplineIcons = {
            "Gestão e Negócios": { icon: "📈", color: "text-blue-400", bg: "theme-blue" },
            "Engenharia de Software": { icon: "💻", color: "text-emerald-400", bg: "theme-green" },
            "Comunicação": { icon: "📢", color: "text-yellow-400", bg: "theme-yellow" },
            "Direito": { icon: "⚖️", color: "text-red-400", bg: "theme-red" },
            "Biomedicina": { icon: "🔬", color: "text-teal-400", bg: "theme-teal" },
            "Matemática Básica": { icon: "🧮", color: "text-orange-400", bg: "theme-orange" },
            "Diversos": { icon: "🧩", color: "text-purple-400", bg: "theme-purple" }
        };

        for (const disc in groupedDecks) {
            const meta = disciplineIcons[disc] || { icon: "📘", color: "text-gray-400", bg: "theme-gray" };
            
            // Count total decks in this discipline
            let totalDecks = 0;
            for(const cat in groupedDecks[disc]) {
                totalDecks += groupedDecks[disc][cat].length;
            }

            const cardElement = document.createElement('div');
            cardElement.className = `subject-card ${meta.bg} group relative w-full h-48 bg-[#161b22]/80 backdrop-blur-md rounded-lg border border-gray-700 p-6 flex flex-col justify-center items-center text-center cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl`;
            cardElement.innerHTML = `
                <div class="gradient-overlay absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                <div class="relative z-10 flex flex-col items-center justify-center">
                    <div class="text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-300">${meta.icon}</div>
                    <h2 class="text-xl md:text-2xl font-bold tech-font ${meta.color}">${disc}</h2>
                    <span class="mt-4 text-xs font-bold tech-font text-gray-500 uppercase tracking-widest">${totalDecks} COLEÇÕES</span>
                </div>
            `;
            
            cardElement.addEventListener('click', () => showCategoryHub(disc));
            disciplineSelection.appendChild(cardElement);
        }
    }

    function renderCategoryHub(discipline) {
        deckSelection.innerHTML = '';
        categoryHubTitle.textContent = discipline;
        categoryHubTitle.setAttribute('data-text', discipline);
        
        const groupedDecks = getGroupedData();
        const disciplineData = groupedDecks[discipline];
        
        if (!disciplineData) return;

        const catOrder = ["Introdução", "Aprofundamento", "Dicas", "Conteúdo Especializado"];
        
        for (const cat of catOrder) {
            const decksInfo = disciplineData[cat];
            if (decksInfo && decksInfo.length > 0) {
                const catDiv = document.createElement('div');
                catDiv.className = 'mb-6 w-full rounded-lg border border-gray-700 bg-[#161b22]/50 overflow-hidden transition-all duration-300';
                
                const headerDiv = document.createElement('div');
                headerDiv.className = 'p-5 flex justify-between items-center bg-[#1c222b] hover:bg-[#252c38] transition-colors cursor-pointer group';
                headerDiv.innerHTML = `
                    <div class="flex items-center space-x-4">
                        <div class="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 group-hover:bg-purple-500/30 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
                        </div>
                        <h3 class="text-xl font-bold tech-font text-gray-200 group-hover:text-purple-400 transition-colors">${cat}</h3>
                    </div>
                    <div class="flex items-center space-x-3">
                        <span class="text-xs font-bold tech-font bg-gray-800 text-gray-400 px-3 py-1 rounded-full border border-gray-700">${decksInfo.length} ITEM(S)</span>
                        <svg class="chevron-svg transform transition-transform duration-300 text-gray-400 group-hover:text-white" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </div>
                `;

                const contentDiv = document.createElement('div');
                contentDiv.className = 'p-6 hidden bg-[#161b22]/80 backdrop-blur-md border-t border-gray-700';
                
                headerDiv.addEventListener('click', () => {
                    contentDiv.classList.toggle('hidden');
                    const chevron = headerDiv.querySelector('.chevron-svg');
                    if (contentDiv.classList.contains('hidden')) {
                        chevron.style.transform = 'rotate(0deg)';
                    } else {
                        chevron.style.transform = 'rotate(180deg)';
                    }
                });
                
                const gridDiv = document.createElement('div');
                gridDiv.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6';

                decksInfo.forEach(info => {
                    const key = info.key;
                    const deck = info.deck;
                    
                    const cardElement = document.createElement('div');
                    cardElement.className = `subject-card theme-${deck.theme} group relative w-full h-[250px] sm:h-72 bg-black/40 backdrop-blur-md rounded-lg border border-gray-700 p-4 shrink-0 flex flex-col justify-between items-center text-center cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]`;
                    cardElement.dataset.subjectKey = key;
                    cardElement.innerHTML = `
                        <div class="gradient-overlay absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                        <div class="relative z-10 flex flex-col items-center justify-center h-full w-full">
                            <div class="icon transform group-hover:scale-110 transition-transform duration-300">${deck.icon}</div>
                            <h4 class="title text-base sm:text-lg font-bold tech-font mt-3 line-clamp-2">${deck.title}</h4>
                            <p class="mt-2 text-xs md:text-sm text-gray-400 flex-grow line-clamp-3">${deck.summary}</p>
                        </div>
                        <span class="cards-count relative z-10 text-[10px] sm:text-xs font-bold tech-font text-gray-500 group-hover:text-inherit transition-colors mt-2 uppercase tracking-widest">${deck.cards.length} CARDS</span>
                    `;
                    
                    cardElement.addEventListener('click', () => startStudyDeck(key));
                    gridDiv.appendChild(cardElement);
                });
                
                contentDiv.appendChild(gridDiv);
                catDiv.appendChild(headerDiv);
                catDiv.appendChild(contentDiv);
                deckSelection.appendChild(catDiv);
            }
        }
    }

    function createFlashcard(cardData, index) {
        const card = document.createElement('div');
        card.className = `study-card absolute w-full h-full p-4 bg-[#161b22]/80 backdrop-blur-md rounded-lg border hover:border-current transition-all duration-300 ease-out flex flex-col cursor-pointer`;
        card.style.zIndex = studyDecks[currentDeckKey].cards.length - index;
        card.dataset.id = cardData.id;
        const topicsHTML = (cardData.topics || []).map((topic, topicIndex) =>
            `<span class="topic-span bg-gray-700/50 text-xs font-medium px-2.5 py-1 rounded-full tech-font hover:bg-current/20 transition-colors duration-200 cursor-pointer" data-topic-index="${topicIndex}">${topic}</span>`
        ).join('');
        card.innerHTML = `<header class="study-card-header flex justify-between items-start border-b border-gray-700 pb-2"><h3 class="text-xl font-bold tech-font">${String(cardData.id).padStart(2, '0')}: ${cardData.title}</h3><div class="flex items-center space-x-2"><button class="qa-button p-1 rounded-full border" title="Testar conhecimento"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg></button></div></header><main class="flex-grow flex flex-col justify-center items-center text-center mt-4 px-2"><p class="italic mb-2 tip">"${cardData.tip}"</p><p class="text-sm text-gray-400">${cardData.description}</p></main><footer class="mt-4 border-t border-gray-700 pt-3"><p class="text-center text-xs text-gray-500 mb-2 tech-font">[TÓPICOS-CHAVE]</p><div class="flex justify-center items-center gap-2 flex-wrap">${topicsHTML}</div></footer>`;
        
        card.addEventListener('click', () => {
            if (cardData.details) {
                openDetailsModal(cardData);
            } else {
                openQaModal(cardData);
            }
        });

        card.querySelector('.qa-button').addEventListener('click', (e) => { e.stopPropagation(); openQaModal(cardData); });
        card.querySelectorAll('.topic-span').forEach(span => { span.addEventListener('click', (e) => { e.stopPropagation(); openTopicModal(cardData, parseInt(e.target.dataset.topicIndex, 10)); }); });
        
        return card;
    }

    function updateDeckView() {
        cardDeck.innerHTML = '';
        const cards = studyDecks[currentDeckKey].cards;
        cards.forEach((cardData, index) => {
            const cardElement = createFlashcard(cardData, index);
            const offset = (index - currentIndex) * 12;
            const scale = 1 - (index - currentIndex) * 0.04;
            if (index < currentIndex) { cardElement.style.transform = 'translateX(-120%) scale(0.8) rotate(-15deg)'; cardElement.style.opacity = '0'; } else { cardElement.style.transform = `translateX(${offset}px) scale(${scale})`; cardElement.style.opacity = `${1 - (index - currentIndex) * 0.2}`; }
            cardDeck.appendChild(cardElement);
        });
        cardCounter.textContent = `${currentIndex + 1} / ${cards.length}`;
        cardCounterMobile.textContent = `${currentIndex + 1} / ${cards.length}`;
    }

    function renderAllModals() {
        let modalsHTML = '';
        for (const key in studyDecks) { const deck = studyDecks[key]; modalsHTML += `<div id="${deck.theme}-topic-modal" class="modal-wrapper fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center p-4 z-[51] hidden"><div class="modal-content-wrapper bg-[#161b22] rounded-lg shadow-2xl w-full max-w-2xl transform scale-95"><header class="modal-header p-4 flex justify-between items-center"><h2 class="modal-title text-2xl font-bold tech-font"></h2><button class="close-modal-btn text-gray-400 hover:text-white text-3xl">&times;</button></header><div class="modal-content p-6 max-h-[60vh] overflow-y-auto text-gray-300 prose prose-invert prose-p:my-2 prose-strong:text-white"></div></div></div><div id="${deck.theme}-qa-modal" class="modal-wrapper qa-modal fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center p-4 z-50 hidden"><div class="modal-content-wrapper bg-[#161b22] rounded-lg shadow-2xl w-full max-w-2xl transform scale-95"><header class="modal-header p-4 flex justify-between items-center"><h2 class="modal-title text-2xl font-bold tech-font">// Teste seu Conhecimento</h2><button class="close-modal-btn text-gray-400 hover:text-white text-3xl">&times;</button></header><div class="p-6"><div class="qa-question mb-4 text-gray-200"></div><div class="qa-answer hidden p-4 bg-black/30 rounded-md border border-gray-700"></div><div class="mt-6 text-center"><button class="reveal-btn font-bold py-2 px-6 rounded-md transition-all duration-200 tech-font">Revelar Resposta</button></div></div></div></div>`; }
        modalsHTML += `
        <div id="readme-modal" class="modal-wrapper fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center p-4 z-50 hidden">
            <div class="modal-content-wrapper bg-[#161b22] border border-gray-500/50 rounded-lg shadow-2xl w-full max-w-3xl transform scale-95">
                <header class="p-4 border-b border-gray-500/30 flex justify-between items-center">
                    <h2 class="text-2xl font-bold tech-font text-gray-300">// Sobre o Projeto: Clube do Estudante</h2>
                    <button class="close-modal-btn text-gray-400 hover:text-white text-3xl">&times;</button>
                </header>
                <div class="modal-content p-6 max-h-[70vh] overflow-y-auto text-gray-300 tech-font space-y-6">

                    <section>
                        <p><strong class="text-white">O <span class="text-purple-400">Clube do Estudante</span></strong> é uma plataforma de aprendizado gamificada, desenhada para tornar o estudo de temas complexos mais dinâmico e eficiente. A metodologia é baseada em <strong>flashcards</strong>, uma técnica comprovada para memorização e fixação de conteúdo.</p>
                    </section>

                    <hr class="border-gray-600" />

                    <section>
                        <h3 class="text-lg font-semibold text-purple-400">// Como Usar</h3>
                        <ul class="list-disc list-inside mt-2 space-y-1">
                            <li><strong>Seleção de Matéria:</strong> Na tela inicial, escolha um dos decks de estudo disponíveis.</li>
                            <li><strong>Navegação:</strong> Use as setas (ou as teclas do teclado) para navegar entre os cards do deck.</li>
                            <li><strong>Tópicos-Chave:</strong> Clique em um tópico-chave dentro de um card para abrir um modal com a explicação detalhada.</li>
                            <li><strong>Teste Rápido:</strong> Use o botão com ícone de interrogação (?) para testar seu conhecimento com uma pergunta e resposta sobre o tema do card.</li>
                        </ul>
                    </section>

                    <hr class="border-gray-600" />

                    <section>
                        <h3 class="text-lg font-semibold text-green-400">// O Conceito</h3>
                        <p class="mt-2">A ideia central é quebrar grandes volumes de informação em pedaços menores e gerenciáveis. Cada card funciona como um gatilho mental, apresentando um conceito, uma dica e os tópicos essenciais. Essa abordagem facilita a revisão e o reforço do aprendizado.</p>
                    </section>

                </div>
            </div>
        </div>
        `;
        modalContainer.innerHTML += modalsHTML;
    }
    
    function applyTheme(themeName) { document.body.className = `bg-gray-900 text-gray-200 theme-${themeName} relative min-h-[100dvh] flex flex-col overflow-x-hidden`; }
    
    function showMainHub() {
        studyDeckView.classList.add('hidden');
        categoryHub.classList.add('hidden');
        mainHub.classList.remove('hidden');
        document.body.className = 'bg-gray-900 text-gray-200 relative min-h-[100dvh] flex flex-col overflow-x-hidden';
        currentDiscipline = null;
    }
    
    function showCategoryHub(discipline) {
        currentDiscipline = discipline;
        mainHub.classList.add('hidden');
        studyDeckView.classList.add('hidden');
        categoryHub.classList.remove('hidden');
        document.body.className = 'bg-gray-900 text-gray-200 relative min-h-[100dvh] flex flex-col overflow-x-hidden';
        renderCategoryHub(discipline);
    }

    function startStudyDeck(subjectKey) {
        if (!studyDecks[subjectKey]) return;
        currentDeckKey = subjectKey;
        currentIndex = 0;
        mainHub.classList.add('hidden');
        categoryHub.classList.add('hidden');
        studyDeckView.classList.remove('hidden');
        applyTheme(studyDecks[subjectKey].theme);
        studyTitle.textContent = studyDecks[subjectKey].title;
        updateDeckView();
    }

    function openDetailsModal(cardData) {
        const modal = document.getElementById('details-modal');
        const modalTitle = document.getElementById('details-modal-title');
        const modalContent = document.getElementById('details-modal-content');
        const theme = studyDecks[currentDeckKey].theme;

        let detailsHtml = `<p class="mb-4 text-gray-300">${cardData.description}</p>`;
        if (cardData.details && cardData.details.subtitle && cardData.details.points) {
            detailsHtml += `<h4 class="font-bold text-lg text-${theme}-400 tech-font mb-2">${cardData.details.subtitle}</h4>`;
            detailsHtml += `<ul class="list-disc list-inside space-y-2 text-gray-200">`;
            cardData.details.points.forEach(point => {
                detailsHtml += `<li>${point}</li>`;
            });
            detailsHtml += `</ul>`;
        }

        modalTitle.textContent = `${String(cardData.id).padStart(2, '0')}: ${cardData.title}`;
        modalContent.innerHTML = detailsHtml;
        
        const header = modal.querySelector('.modal-header');
        header.className = `modal-header p-4 flex justify-between items-center border-b border-${theme}-500/30`;
        modalTitle.className = `modal-title text-2xl font-bold tech-font text-${theme}-400`;
        
        showModal(modal);
    }
    
    function openTopicModal(cardData, topicIndex) {
        const theme = studyDecks[currentDeckKey].theme;
        const topicDetail = cardData.topicsDetails[topicIndex];
        if (!topicDetail) return;
        const modal = document.getElementById(`${theme}-topic-modal`);
        modal.querySelector('.modal-title').textContent = topicDetail.title;
        modal.querySelector('.modal-content').innerHTML = topicDetail.content;
        showModal(modal);
    }

    function openQaModal(cardData) {
        const theme = studyDecks[currentDeckKey].theme;
        const modal = document.getElementById(`${theme}-qa-modal`);
        modal.querySelector('.qa-question').innerHTML = `<p class="font-bold">Pergunta:</p><p>${cardData.question}</p>`;
        const answerDiv = modal.querySelector('.qa-answer');
        answerDiv.innerHTML = `<p class="font-bold">Resposta:</p><p><strong>${cardData.answer}</strong></p>`;
        answerDiv.classList.add('hidden');
        const revealBtn = modal.querySelector('.reveal-btn');
        revealBtn.textContent = "Revelar Resposta";
        revealBtn.onclick = () => { answerDiv.classList.remove('hidden'); revealBtn.textContent = "Resposta Revelada"; };
        showModal(modal);
    }

    function showModal(modalElement) {
        if (!modalElement) return;
        modalElement.classList.remove('hidden');
        setTimeout(() => { modalElement.querySelector('.modal-content-wrapper').classList.add('scale-100'); modalElement.querySelector('.modal-content-wrapper').classList.remove('scale-95'); }, 10);
    }

    function closeModal(modalElement) {
        if (!modalElement) return;
        const contentWrapper = modalElement.querySelector('.modal-content-wrapper');
        if (contentWrapper) { contentWrapper.classList.remove('scale-100'); contentWrapper.classList.add('scale-95'); }
        setTimeout(() => modalElement.classList.add('hidden'), 300);
    }

    // --- EVENT LISTENERS ---

    // Voltar para o hub de categorias
    backToHubBtn.addEventListener('click', () => {
        if (currentDiscipline) {
            showCategoryHub(currentDiscipline);
        } else {
            showMainHub();
        }
    });

    // Voltar para o hub principal a partir do category hub
    if (backToMainHubBtn) {
        backToMainHubBtn.addEventListener('click', showMainHub);
    }

    // Navegar para o card anterior
    const handlePrev = () => {
        if (!currentDeckKey) return;
        const cardCount = studyDecks[currentDeckKey].cards.length;
        currentIndex = (currentIndex - 1 + cardCount) % cardCount;
        updateDeckView();
    };
    
    prevBtn.addEventListener('click', handlePrev);
    if(prevBtnMobile) prevBtnMobile.addEventListener('click', handlePrev);

    // Navegar para o próximo card
    const handleNext = () => {
        if (!currentDeckKey) return;
        const cardCount = studyDecks[currentDeckKey].cards.length;
        currentIndex = (currentIndex + 1) % cardCount;
        updateDeckView();
    };
    
    nextBtn.addEventListener('click', handleNext);
    if(nextBtnMobile) nextBtnMobile.addEventListener('click', handleNext);

    // Abrir o modal "Sobre o Projeto"
    readmeBtn.addEventListener('click', () => {
        showModal(document.getElementById('readme-modal'));
    });

    // Fechar modal ao clicar no "X" ou fora da área de conteúdo
    modalContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('close-modal-btn')) {
            closeModal(e.target.closest('.modal-wrapper'));
        }
        if (e.target.classList.contains('modal-wrapper')) {
            closeModal(e.target);
        }
    });

    // Teclas de atalho (Escape, setas)
    window.addEventListener('keydown', (e) => {
        const isModalOpen = document.querySelector('.modal-wrapper:not(.hidden)');

        // ESC fecha modal ou volta
        if (e.key === 'Escape') {
            if (isModalOpen) {
                closeModal(isModalOpen);
            } else if (!studyDeckView.classList.contains('hidden')) {
                if (currentDiscipline) showCategoryHub(currentDiscipline);
                else showMainHub();
            } else if (!categoryHub.classList.contains('hidden')) {
                showMainHub();
            }
        }

        // Navegação por teclado (setas esquerda/direita)
        if (isModalOpen) return;

        if (!studyDeckView.classList.contains('hidden')) {
            if (e.key === 'ArrowLeft') prevBtn.click();
            if (e.key === 'ArrowRight') nextBtn.click();
        }
    });

    // --- INICIALIZAÇÃO ---
    function init() {
        try {
            renderAllModals();
            renderDisciplineCards();
            console.log("Aplicação pronta.");
        } catch (error) {
            console.error("Um erro fatal ocorreu durante a inicialização:", error);
            disciplineSelection.innerHTML = `<p class="text-red-500 text-center col-span-full">Ocorreu um erro fatal ao carregar a aplicação. Verifique o console (F12) para detalhes técnicos.</p>`;
        }
    }
    
    init();
});
