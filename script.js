document.addEventListener('DOMContentLoaded', () => {
    
    // DATA LAYER - ESTRUTURA DOS COMPONENTES DINÂMICOS
    const praticasDados = [
        {
            titulo: "Sistema de Plantio Direto",
            descricao: "Protegemos o solo mantendo os resíduos vegetais da colheita anterior. Essa técnica reduz drasticamente a erosão, preserva a umidade natural da terra e fixa o carbono organicamente no solo, combatendo o aquecimento global.",
            sugestaoImagem: "[Sugestão Visual: Solo coberto com palhada seca orgânica e novos brotos verdes emergindo de forma saudável]"
        },
        {
            titulo: "Reuso Inteligente de Água",
            descricao: "Implementamos sistemas avançados de captação de água da chuva e automação microscópica por gotejamento. Monitoramos a necessidade hídrica em tempo real via sensores de solo, reduzindo o desperdício em até 45%.",
            sugestaoImagem: "[Sugestão Visual: Aspersor de alta tecnologia operando ao entardecer sob uma gestão eficiente de recursos]"
        },
        {
            titulo: "Redução e Mitigação de Carbono",
            descricao: "Nossas fazendas operam sob balanço de carbono neutro. Integramos lavoura-pecuária-floresta (ILPF), neutralizando as emissões de gases estufa por meio do plantio estratégico de árvores nativas junto às áreas cultivadas.",
            sugestaoImagem: "[Sugestão Visual: Fileiras de plantações intercaladas com faixas de árvores altas e frondosas]"
        }
    ];

    const novidadesDados = [
        {
            tag: "Tendência",
            titulo: "Drones e Inteligência Artificial no Manejo Ecológico",
            preview: "Como algoritmos de ponta mapeiam pragas com precisão milimétrica, eliminando a necessidade de aplicação massiva de defensivos e poupando a fauna local."
        },
        {
            tag: "Técnica Agrícola",
            titulo: "O Poder dos Bioinsumos e Adubação Verde",
            preview: "Descubra como microrganismos benéficos e plantas de cobertura estão substituindo fertilizantes químicos tradicionais e regenerando solos desgastados."
        },
        {
            tag: "Mercado",
            titulo: "Certificação Verde: Valorizando a Produção Limpa",
            preview: "Entenda as exigências do mercado internacional para commodities rastreáveis e como a conformidade ecológica abre portas para créditos verdes globais."
        }
    ];

    // RENDERIZANDO ACORDEÃO (NOSSAS PRÁTICAS)
    const accordionContainer = document.getElementById('accordion-container');
    if (accordionContainer) {
        praticasDados.forEach((item, index) => {
            const accordionItem = document.createElement('div');
            accordionItem.className = 'accordion-item';
            accordionItem.innerHTML = `
                <button class="accordion-header" aria-expanded="false">
                    <span>${item.titulo}</span>
                    <span class="icon-arrow">▼</span>
                </button>
                <div class="accordion-content">
                    <p style="margin-bottom: 15px;">${item.descricao}</p>
                    <small style="color: var(--primary-light); font-style: italic;">${item.sugestaoImagem}</small>
                </div>
            `;
            accordionContainer.appendChild(accordionItem);
        });

        // Lógica de Ativação do Acordeão
        const headers = accordionContainer.querySelectorAll('.accordion-header');
        headers.forEach(header => {
            header.addEventListener('click', function() {
                const item = this.parentElement;
                const isActive = item.classList.contains('active');
                
                // Fecha todos antes de abrir o atual
                document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
                
                if (!isActive) {
                    item.classList.add('active');
                    this.setAttribute('aria-expanded', 'true');
                } else {
                    this.setAttribute('aria-expanded', 'false');
                }
            });
        });
    }

    // RENDERIZANDO CARROSSEL (NOVIDADES E DICAS)
    const carouselContainer = document.getElementById('carousel-container');
    if (carouselContainer) {
        novidadesDados.forEach(item => {
            const slide = document.createElement('div');
            slide.className = 'carousel-item';
            slide.innerHTML = `
                <span class="carousel-tag">${item.tag}</span>
                <h3>${item.titulo}</h3>
                <p style="color: var(--text-muted); margin-top: 10px;">${item.preview}</p>
            `;
            carouselContainer.appendChild(slide);
        });

        // Lógica de Navegação do Carrossel
        let currentIndex = 0;
        const nextBtn = document.getElementById('carousel-next');
        const prevBtn = document.getElementById('carousel-prev');
        const items = document.querySelectorAll('.carousel-item');
        
        function updateCarousel() {
            const step = items[0].clientWidth + 32; // width + gap
            carouselContainer.style.transform = `translateX(${-currentIndex * step}px)`;
        }

        if(nextBtn && prevBtn) {
            nextBtn.addEventListener('click', () => {
                const maxIndex = window.innerWidth < 768 ? items.length - 1 : items.length - 2;
                if (currentIndex < maxIndex) {
                    currentIndex++;
                    updateCarousel();
                }
            });

            prevBtn.addEventListener('click', () => {
                if (currentIndex > 0) {
                    currentIndex--;
                    updateCarousel();
                }
            });

            window.addEventListener('resize', updateCarousel);
        }
    }

    // GERENCIAMENTO DE ACESSIBILIDADE
    let currentFontSize = 16;
    const htmlElement = document.documentElement;

    document.getElementById('btn-font-increase')?.addEventListener('click', () => {
        if (currentFontSize < 24) {
            currentFontSize += 2;
            htmlElement.style.setProperty('--base-font-size', `${currentFontSize}px`);
        }
    });

    document.getElementById('btn-font-decrease')?.addEventListener('click', () => {
        if (currentFontSize > 12) {
            currentFontSize -= 2;
            htmlElement.style.setProperty('--base-font-size', `${currentFontSize}px`);
        }
    });

    document.getElementById('btn-contrast')?.addEventListener('click', () => {
        document.body.classList.toggle('high-contrast');
    });

    // FORMULÁRIO DE CONTATO
    document.getElementById('form-contato')?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Obrigado pelo contato! Nossa equipe de engenheiros agrônomos retornará em breve.');
        e.target.reset();
    });
});