gsap.registerPlugin(ScrollTrigger);

const perguntas = [
    {
        pergunta: "O que é coleta seletiva?",
        alternativas: [
            "A) A coleta de lixo feita apenas uma vez por semana.",
            "B) A separação dos resíduos de acordo com seus materiais para facilitar a reciclagem.",
            "C) A queima do lixo doméstico.",
            "D) O descarte de lixo em terrenos baldios."
        ],
        correta: 1,
        explicacao: "Alternativa B está correta pois a coleta seletiva separa materiais para reciclagem."
    },
    {
        pergunta: "Qual cor da lixeira é geralmente usada para papel?",
        alternativas: ["A) Vermelho", "B) Verde", "C) Azul", "D) Amarelo"],
        correta: 2,
        explicacao: "A cor azul é usada para papel."
    },
    {
        pergunta: "Em qual lixeira devem ser descartadas garrafas de vidro?",
        alternativas: ["A) Azul", "B) Vermelha", "C) Amarela", "D) Verde"],
        correta: 3,
        explicacao: "O vidro é descartado na lixeira verde."
    },
    {
        // Dica: todas as opções abaixo são recicláveis; considere ajustar as incorretas.
        pergunta: "Qual destes materiais é reciclável?",
        alternativas: ["A) Metal", "B) Vidro", "C) Papel", "D) Plástico"],
        correta: 0,
        explicacao: "Metais são recicláveis."
    },
    {
        pergunta: "A lixeira vermelha é destinada a:",
        alternativas: ["A) Metal", "B) Vidro", "C) Plástico", "D) Papel"],
        correta: 2,
        explicacao: "Plástico vai na lixeira vermelha."
    },
    {
        pergunta: "Qual é um dos principais benefícios da coleta seletiva?",
        alternativas: [
            "A) Aumentar a quantidade de lixo nos aterros.",
            "B) Facilitar a reciclagem e reduzir a poluição.",
            "C) Incentivar o desperdício.",
            "D) Eliminar a necessidade de reciclagem."
        ],
        correta: 1,
        explicacao: "Ela reduz poluição e facilita reciclagem."
    },
    {
        pergunta: "Em qual lixeira devem ser colocadas latinhas de alumínio?",
        alternativas: ["A) Verde", "B) Azul", "C) Amarela", "D) Vermelha"],
        correta: 2,
        explicacao: "Latinhas vão na amarela."
    },
    {
        pergunta: "O que deve ser feito antes de descartar embalagens recicláveis?",
        alternativas: [
            "A) Quebrá-las.",
            "B) Pintá-las.",
            "C) Lavá-las ou remover o excesso de resíduos.",
            "D) Enterrá-las."
        ],
        correta: 2,
        explicacao: "Devem ser limpas antes do descarte."
    },
    {
        pergunta: "Qual material deve ser descartado na lixeira amarela?",
        alternativas: ["A) Metal", "B) Vidro", "C) Papel", "D) Plástico"],
        correta: 0,
        explicacao: "Amarela é para metais."
    },
    {
        pergunta: "Qual atitude ajuda a preservar o meio ambiente?",
        alternativas: [
            "A) Jogar lixo em rios.",
            "B) Misturar todo o lixo.",
            "C) Separar corretamente os resíduos para reciclagem.",
            "D) Queimar resíduos em casa."
        ],
        correta: 2,
        explicacao: "Separar corretamente ajuda o meio ambiente."
    }
];

const conteudos = [
    {
        titulo: "Coleta Seletiva",
        texto: "A coleta seletiva é o processo de separação e recolhimento dos resíduos descartados por nós, de acordo com a sua composição (orgânicos e recicláveis). Em vez de misturar tudo, separamos o que pode ser reaproveitado. Isso evita o esgotamento de recursos naturais e reduz o volume de lixo acumulado em aterros sanitários."
    },
    {
        titulo: "Lixeira Azul",
        texto: "A lixeira azul é destinada exclusivamente ao descarte de papéis e papelões. Exemplos comuns incluem cadernos velhos, caixas de embalagens, folhas impressas, jornais e revistas. Atenção: papéis sujos de gordura (como caixas de pizza), fitas adesivas, papel higiênico e guardanapos usados não devem ser jogados aqui, pois contaminam o processo."
    },
    {
        titulo: "Lixeira Verde",
        texto: "O vidro deve ser descartado na lixeira verde. É um dos materiais mais fantásticos para a reciclagem, pois pode ser 100% reutilizado infinitas vezes sem perder a qualidade. Podem ser descartados copos, garrafas, potes de conserva e frascos de perfume. Lembre-se: espelhos, cerâmicas, porcelanas e lâmpadas não entram nessa categoria."
    },
    {
        titulo: "Lixeira Vermelha",
        texto: "Reservada para plásticos em geral. É onde você deve descartar garrafas PET, embalagens de produtos de limpeza, sacolas de supermercado, potes de alimentos e tampinhas. O plástico demora centenas de anos para se decompor na natureza, tornando a sua reciclagem essencial para proteger a fauna e a flora do planeta."
    },
    {
        titulo: "Lixeira Amarela",
        texto: "A cor amarela serve para identificar o descarte de metais ferrosos e não-ferrosos. O maior exemplo prático no nosso dia a dia são as latinhas de alumínio de refrigerante e suco. O alumínio tem um alto valor comercial de reciclagem e o processo consome apenas 5% da energia que seria necessária para produzir alumínio do zero."
    },
    {
        titulo: "Materiais Recicláveis",
        texto: "São materiais que, após o uso, podem ser transformados em novos produtos através de processos industriais ou artesanais. Os quatro principais tipos são: metal, vidro, papel e plástico. Ao reciclar, reduzimos a extração de matérias-primas da natureza, economizamos água e gastamos muito menos energia elétrica na produção."
    },
    {
        titulo: "Benefícios da Reciclagem",
        texto: "Reciclar traz vantagens econômicas, sociais e ambientais. Ela diminui drasticamente a poluição do solo, do ar e da água. Além disso, a cadeia de reciclagem gera milhares de empregos e renda para catadores e cooperativas de materiais recicláveis, movimentando a economia sustentável."
    },
    {
        titulo: "Higienização do Lixo",
        texto: "Antes de jogar qualquer embalagem na lixeira reciclável, é fundamental remover o excesso de resíduos de alimentos ou líquidos (dar uma rápida lavada ou passar um papel). Embalagens muito sujas atraem animais vetores de doenças, geram mau cheiro e podem estragar papéis e papelões que estão limpos no mesmo cesto."
    },
    {
        titulo: "Destinação dos Metais",
        texto: "Todos os objetos feitos de metal (como pregos, parafusos, panelas velhas sem cabo e latas de conserva) vão para a lixeira amarela. Na indústria de reciclagem, esses materiais são fundidos em altíssimas temperaturas e transformados em novas chapas metálicas prontas para virar novos produtos, economizando minério de ferro e bauxita."
    },
    {
        titulo: "Atitudes Sustentáveis",
        texto: "Preservar o meio ambiente depende de pequenos hábitos diários. Misturar todo o lixo anula a chance de reaproveitamento. A melhor atitude é praticar a separação correta em casa, reduzir o consumo de itens descartáveis de uso único (como copos de plástico) e apoiar a coleta seletiva do seu bairro ou condomínio."
    }
];

let perguntaAtual = 0;
let pontos = 0;
let tempo = 0;
let intervalo;
let erros = [];
let respondendo = false;

// ELEMENTOS
const telaInicial = document.getElementById("telaInicial");
const telaQuiz = document.getElementById("telaQuiz");
const telaFinal = document.getElementById("telaFinal");

const perguntaElemento = document.getElementById("pergunta");
const alternativasElemento = document.getElementById("alternativas");
const contadorPergunta = document.getElementById("contadorPergunta");
const barraProgresso = document.getElementById("barraProgresso");
const resultadoElemento = document.getElementById("resultado");
const cronometro = document.getElementById("cronometro");
const relatorioErros = document.getElementById("relatorioErros");

// --- ANIMAÇÕES INICIAIS E SCROLLTRIGGER ---
window.addEventListener("DOMContentLoaded", () => {

    mostrarConteudo(0, false);

    // Entrada da Central de Estudos
    const tlEstudos = gsap.timeline({
        scrollTrigger: {
            trigger: "#estudos",
            start: "top 75%",
            toggleActions: "play none none reverse"
        }
    });

    tlEstudos
        .from(".estudos-box", { opacity: 0, y: 50, duration: 0.65, ease: "power3.out" })
        .from(".estudos-menu .card", {
            opacity: 0,
            x: -16,
            stagger: 0.04,
            duration: 0.35,
            ease: "power2.out",
            clearProps: "transform"
        }, "-=0.35")
        .from("#conteudoExtra", { opacity: 0, y: 20, duration: 0.45 }, "-=0.3");

    // Entrada da seção Sobre Nós
    const tlSobre = gsap.timeline({
        scrollTrigger: {
            trigger: "#sobre",
            start: "top 75%",
            toggleActions: "play none none reverse"
        }
    });

    tlSobre
        .from(".sobre-box", { opacity: 0, y: 50, duration: 0.65, ease: "power3.out" })
        .from(".sobre-item", {
            opacity: 0,
            y: 25,
            stagger: 0.12,
            duration: 0.45,
            ease: "power2.out"
        }, "-=0.3");
    // 1. Entrada sequencial da tela inicial
    const tlInicio = gsap.timeline({ defaults: { ease: "power3.out" } });
    tlInicio
        .from("#telaInicial", { opacity: 0, y: 40, scale: 0.96, duration: 0.7 })
        .from("#telaInicial h1", { opacity: 0, y: 20, duration: 0.5 }, "-=0.35")
        .from("#telaInicial p", { opacity: 0, y: 15, duration: 0.45 }, "-=0.3")
        .from("#telaInicial button", { opacity: 0, scale: 0.85, duration: 0.4, ease: "back.out(1.7)" }, "-=0.2");

    // 2. Seção Central de Estudos ativada ao rolar a página
    const tlEstudos = gsap.timeline({
        scrollTrigger: {
            trigger: "#estudos",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });

    tlEstudos
        .from("#estudos", { opacity: 0, y: 60, duration: 0.7, ease: "power3.out" })
        .from("#estudos h1, #subtitulo", { opacity: 0, y: 20, stagger: 0.12, duration: 0.5 }, "-=0.4")
        .from(".card", {
            opacity: 0,
            y: 25,
            scale: 0.9,
            stagger: 0.06,
            duration: 0.4,
            ease: "back.out(1.4)"
        }, "-=0.25")
        .from("#conteudoExtra", { opacity: 0, y: 20, duration: 0.45 }, "-=0.2");

    // 3. Efeito hover nos cards controlado pelo GSAP (sem conflito com ScrollTrigger)
    document.querySelectorAll(".card").forEach(card => {
        card.addEventListener("mouseenter", () => {
            gsap.to(card, { scale: 1.06, duration: 0.2, ease: "power2.out" });
        });
        card.addEventListener("mouseleave", () => {
            gsap.to(card, { scale: 1, duration: 0.2, ease: "power2.out" });
        });
    });
});

// 4. Sombra e compactação da navbar ao rolar
    const navbar = document.getElementById("navbar");
    ScrollTrigger.create({
        start: "top -30",
        onEnter: () => navbar.classList.add("scrolled"),
        onLeaveBack: () => navbar.classList.remove("scrolled")
    });

    // 5. Menu mobile (hambúrguer)
    const menuToggle = document.getElementById("menuToggle");
    const navbarLinks = document.getElementById("navbarLinks");
    const linksMenu = document.querySelectorAll(".nav-link");

    menuToggle.addEventListener("click", () => {
        const aberto = navbarLinks.classList.toggle("aberto");
        menuToggle.classList.toggle("aberto", aberto);
        menuToggle.setAttribute("aria-expanded", aberto);
    });

    linksMenu.forEach(link => {
        link.addEventListener("click", () => {
            navbarLinks.classList.remove("aberto");
            menuToggle.classList.remove("aberto");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    // 6. ScrollSpy: destaca automaticamente a aba da seção visível
    const secoes = ["QuizArea", "estudos", "sobre"];
    const ativarLink = (id) => {
        linksMenu.forEach(link => {
            link.classList.toggle("ativo", link.dataset.section === id);
        });
    };

    secoes.forEach(id => {
        ScrollTrigger.create({
            trigger: `#${id}`,
            start: "top 45%",
            end: "bottom 45%",
            onEnter: () => ativarLink(id),
            onEnterBack: () => ativarLink(id)
        });
    });

    // 7. Entrada da seção Sobre Nós com ScrollTrigger
    const tlSobre = gsap.timeline({
        scrollTrigger: {
            trigger: "#sobre",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });

    tlSobre
        .from("#sobre", { opacity: 0, y: 50, duration: 0.65, ease: "power3.out" })
        .from(".sobre-item", {
            opacity: 0,
            y: 25,
            stagger: 0.12,
            duration: 0.45,
            ease: "power2.out"
        }, "-=0.3")
        .from(".sobre-cta", { opacity: 0, scale: 0.92, duration: 0.35, ease: "back.out(1.5)" }, "-=0.2");

// Helper para trocar telas com fade + slide
function trocarTela(telaSair, telaEntrar, aoEntrar) {
    gsap.to(telaSair, {
        opacity: 0,
        y: -25,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
            telaSair.style.display = "none";
            telaEntrar.style.display = "block";

            if (aoEntrar) aoEntrar();

            gsap.fromTo(
                telaEntrar,
                { opacity: 0, y: 30, scale: 0.97 },
                { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "power3.out" }
            );
            ScrollTrigger.refresh();
        }
    });
}

// --- LÓGICA DO QUIZ ---
function iniciarQuiz() {
    perguntaAtual = 0;
    pontos = 0;
    tempo = 0;
    erros = [];
    respondendo = false;

    gsap.set(barraProgresso, { width: "0%" });
    relatorioErros.innerHTML = "";
    cronometro.textContent = "Tempo: 0s";

    clearInterval(intervalo);
    intervalo = setInterval(() => {
        tempo++;
        cronometro.textContent = `Tempo: ${tempo}s`;
    }, 1000);

    const telaAtiva = telaFinal.style.display === "block" ? telaFinal : telaInicial;
    trocarTela(telaAtiva, telaQuiz, mostrarPergunta);
}

function mostrarPergunta() {
    respondendo = false;
    alternativasElemento.innerHTML = "";

    contadorPergunta.textContent = `Pergunta ${perguntaAtual + 1} de ${perguntas.length}`;

    const progresso = (perguntaAtual / perguntas.length) * 100;
    gsap.to(barraProgresso, { width: `${progresso}%`, duration: 0.45, ease: "power2.out" });

    const atual = perguntas[perguntaAtual];
    perguntaElemento.textContent = atual.pergunta;

    atual.alternativas.forEach((alt, indice) => {
        const botao = document.createElement("button");
        botao.textContent = alt;
        botao.onclick = () => verificarResposta(indice, botao);
        alternativasElemento.appendChild(botao);
    });

    // Animação da pergunta e das alternativas em cascata
    gsap.fromTo(
        perguntaElemento,
        { opacity: 0, x: 25 },
        { opacity: 1, x: 0, duration: 0.35, ease: "power2.out" }
    );

    gsap.fromTo(
        "#alternativas button",
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.3, stagger: 0.06, ease: "power2.out" }
    );
}

function verificarResposta(respostaSelecionada, botaoClicado) {
    if (respondendo) return;
    respondendo = true;

    const atual = perguntas[perguntaAtual];
    const acertou = respostaSelecionada === atual.correta;

    if (acertou) {
        pontos++;
        botaoClicado.classList.add("btn-correta");
        gsap.fromTo(botaoClicado, { scale: 1 }, { scale: 1.03, yoyo: true, repeat: 1, duration: 0.15 });
    } else {
        erros.push({
            pergunta: atual.pergunta,
            respostaCorreta: atual.alternativas[atual.correta],
            explicacao: atual.explicacao
        });
        botaoClicado.classList.add("btn-errada");
        // Tremida horizontal ao errar
        gsap.to(botaoClicado, { x: 8, duration: 0.06, repeat: 5, yoyo: true, clearProps: "x" });
    }

    setTimeout(() => {
        perguntaAtual++;
        if (perguntaAtual < perguntas.length) {
            mostrarPergunta();
        } else {
            finalizarQuiz();
        }
    }, 550);
}

function finalizarQuiz() {
    clearInterval(intervalo);
    gsap.to(barraProgresso, { width: "100%", duration: 0.35 });

    trocarTela(telaQuiz, telaFinal, () => {
        telaFinal.scrollTop = 0;

        resultadoElemento.innerHTML = `
            <strong>Pontuação:</strong> <span id="placarAnimado">0</span>/${perguntas.length}
            <br><br>
            <strong>Tempo:</strong> ${tempo} segundos
        `;

        // Contador animado da pontuação
        const contador = { valor: 0 };
        gsap.to(contador, {
            valor: pontos,
            duration: 0.9,
            ease: "power2.out",
            onUpdate: () => {
                document.getElementById("placarAnimado").textContent = Math.round(contador.valor);
            }
        });

        relatorioErros.innerHTML = "";
        if (erros.length > 0) {
            relatorioErros.innerHTML = "<h2>Questões que você errou:</h2>";
            erros.forEach(erro => {
                relatorioErros.innerHTML += `
                    <div class="erro">
                        <h3>${erro.pergunta}</h3>
                        <p><strong>Resposta correta:</strong> ${erro.respostaCorreta}</p>
                        <p><strong>Explicação:</strong> ${erro.explicacao}</p>
                    </div>
                `;
            });

            gsap.fromTo(
                ".erro",
                { opacity: 0, x: -20 },
                { opacity: 1, x: 0, stagger: 0.1, duration: 0.4, delay: 0.25, ease: "power2.out" }
            );
        } else {
            relatorioErros.innerHTML = "<h2>🎉 Parabéns! Você acertou todas as questões!</h2>";
            gsap.fromTo(
                "#relatorioErros h2",
                { opacity: 0, scale: 0.8 },
                { opacity: 1, scale: 1, duration: 0.5, delay: 0.2, ease: "back.out(1.7)" }
            );
        }
    });
}

function reiniciarQuiz() {
    clearInterval(intervalo);
    perguntaAtual = 0;
    pontos = 0;
    tempo = 0;
    erros = [];
    respondendo = false;

    gsap.set(barraProgresso, { width: "0%" });
    trocarTela(telaFinal, telaInicial);
}

let temaAtual = 0;

const estiloTemas = [
    { label: "Conceito", cor: "#4ec591", texto: "#ffffff" },
    { label: "Papel e Papelão", cor: "#1976d2", texto: "#ffffff" },
    { label: "Vidro", cor: "#2e7d32", texto: "#ffffff" },
    { label: "Plástico", cor: "#d32f2f", texto: "#ffffff" },
    { label: "Metal", cor: "#eab308", texto: "#0a253a" },
    { label: "Classificação", cor: "#0288d1", texto: "#ffffff" },
    { label: "Impacto", cor: "#4ec591", texto: "#ffffff" },
    { label: "Boas Práticas", cor: "#00897b", texto: "#ffffff" },
    { label: "Metal", cor: "#eab308", texto: "#0a253a" },
    { label: "Dia a Dia", cor: "#f37c3e", texto: "#ffffff" }
];

function mostrarConteudo(indice, animar = true) {
    temaAtual = indice;

    const painel = document.getElementById("conteudoExtra");
    const corpo = document.getElementById("conteudoAnimado");
    const badge = document.getElementById("temaBadge");
    const contador = document.getElementById("temaContador");
    const titulo = document.getElementById("temaTitulo");
    const texto = document.getElementById("temaTexto");
    const btnAnterior = document.getElementById("btnTemaAnterior");
    const btnProximo = document.getElementById("btnTemaProximo");
    const cards = document.querySelectorAll(".estudos-menu .card");

    const estilo = estiloTemas[indice];

    painel.style.setProperty("--cor-tema", estilo.cor);
    painel.style.setProperty("--cor-texto-badge", estilo.texto);

    cards.forEach((card, i) => {
        card.classList.toggle("ativo", i === indice);
        card.style.setProperty("--cor-tema", estilo.cor);
    });

    btnAnterior.disabled = indice === 0;
    btnProximo.disabled = indice === conteudos.length - 1;

    const atualizarTextos = () => {
        badge.textContent = estilo.label;
        contador.textContent = `Tema ${indice + 1} de ${conteudos.length}`;
        titulo.textContent = conteudos[indice].titulo;
        texto.textContent = conteudos[indice].texto.trim();
    };

    if (!animar) {
        atualizarTextos();
        return;
    }

    gsap.killTweensOf(corpo);
    gsap.to(corpo, {
        opacity: 0,
        y: 8,
        duration: 0.16,
        onComplete: () => {
            atualizarTextos();
            gsap.fromTo(
                corpo,
                { opacity: 0, y: -8 },
                { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }
            );
        }
    });
}

function mudarTema(direcao) {
    const proximo = temaAtual + direcao;
    if (proximo >= 0 && proximo < conteudos.length) {
        mostrarConteudo(proximo);
    }
}
