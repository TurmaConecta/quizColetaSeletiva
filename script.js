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
        alternativas: ["A) Vermelho","B) Verde","C) Azul","D) Amarelo"],
        correta: 2,
        explicacao: "A cor azul é usada para papel."
    },
    {
        pergunta: "Em qual lixeira devem ser descartadas garrafas de vidro?",
        alternativas: ["A) Azul","B) Vermelha","C) Amarela","D) Verde"],
        correta: 3,
        explicacao: "O vidro é descartado na lixeira verde."
    },
    {
        pergunta: "Qual destes materiais é reciclável?",
        alternativas: ["A) Metal","B) Vidro","C) Papel","D) Plástico"],
        correta: 0,
        explicacao: "Metais são recicláveis."
    },
    {
        pergunta: "A lixeira vermelha é destinada a:",
        alternativas: ["A) Metal","B) Vidro","C) Plástico","D) Papel"],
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
        alternativas: ["A) Verde","B) Azul","C) Amarela","D) Vermelha"],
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
        alternativas: ["A) Metal","B) Vidro","C) Papel","D) Plástico"],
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

let perguntaAtual = 0;
let pontos = 0;
let tempo = 0;
let intervalo;
let erros = [];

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

function iniciarQuiz() {

    perguntaAtual = 0;
    pontos = 0;
    tempo = 0;
    erros = [];

    barraProgresso.style.width = "0%";
    relatorioErros.innerHTML = "";

    cronometro.textContent = "Tempo: 0s";

    telaInicial.style.display = "none";
    telaFinal.style.display = "none";
    telaQuiz.style.display = "block";

    intervalo = setInterval(() => {
        tempo++;
        cronometro.textContent = `Tempo: ${tempo}s`;
    }, 1000);

    mostrarPergunta();
}

function mostrarPergunta() {

    alternativasElemento.innerHTML = "";

    contadorPergunta.textContent =
        `Pergunta ${perguntaAtual + 1} de ${perguntas.length}`;

    let progresso =
        (perguntaAtual / perguntas.length) * 100;

    barraProgresso.style.width = progresso + "%";

    const atual = perguntas[perguntaAtual];

    perguntaElemento.textContent = atual.pergunta;

    atual.alternativas.forEach((alt, indice) => {
        const botao = document.createElement("button");
        botao.textContent = alt;

        botao.onclick = () => verificarResposta(indice);

        alternativasElemento.appendChild(botao);
    });
}

function verificarResposta(respostaSelecionada) {

    const atual = perguntas[perguntaAtual];

    if (respostaSelecionada === atual.correta) {
        pontos++;
    } else {
        erros.push({
            pergunta: atual.pergunta,
            respostaCorreta: atual.alternativas[atual.correta],
            explicacao: atual.explicacao
        });
    }

    perguntaAtual++;

    if (perguntaAtual < perguntas.length) {
        mostrarPergunta();
    } else {
        finalizarQuiz();
    }
}

function finalizarQuiz() {

    clearInterval(intervalo);

    barraProgresso.style.width = "100%";

    telaQuiz.style.display = "none";
    telaFinal.style.display = "block";

    resultadoElemento.innerHTML = `
        <strong>Pontuação:</strong> ${pontos}/${perguntas.length}
        <br><br>
        <strong>Tempo:</strong> ${tempo} segundos
    `;

    relatorioErros.innerHTML = "";

    if (erros.length > 0) {

        relatorioErros.innerHTML += "<h2>Questões que você errou:</h2>";

        erros.forEach(erro => {
            relatorioErros.innerHTML += `
                <div class="erro">
                    <h3>${erro.pergunta}</h3>
                    <p><strong>Resposta correta:</strong> ${erro.respostaCorreta}</p>
                    <p><strong>Explicação:</strong> ${erro.explicacao}</p>
                </div>
            `;
        });

    } else {
        relatorioErros.innerHTML = `
            <h2>🎉 Parabéns! Você acertou todas as questões!</h2>
        `;
    }
}

function reiniciarQuiz() {

    clearInterval(intervalo);

    perguntaAtual = 0;
    pontos = 0;
    tempo = 0;
    erros = [];

    barraProgresso.style.width = "0%";

    telaFinal.style.display = "none";
    telaQuiz.style.display = "none";
    telaInicial.style.display = "block";
}

const conteudos = [

{
titulo: "Coleta Seletiva",	
texto: `
A coleta seletiva é o processo de separação e recolhimento dos resíduos descartados por nós, de acordo com a sua composição (orgânicos e recicláveis). Em vez de misturar tudo, separamos o que pode ser reaproveitado. Isso evita o esgotamento de recursos naturais e reduz o volume de lixo acumulado em aterros sanitários.

`
},

{
titulo: "Lixeira Azul",
texto: `
A lixeira azul é destinada exclusivamente ao descarte de papéis e papelões. Exemplos comuns incluem cadernos velhos, caixas de embalagens, folhas impressas, jornais e revistas. Atenção: papéis sujos de gordura (como caixas de pizza), fitas adesivas, papel higiênico e guardanapos usados não devem ser jogados aqui, pois contaminam o processo.

`
},

{
titulo: "Lixeira Verde",	
texto: `
O vidro deve ser descartado na lixeira verde. É um dos materiais mais fantásticos para a reciclagem, pois pode ser 100% reutilizado infinitas vezes sem perder a qualidade. Podem ser descartados copos, garrafas, potes de conserva e frascos de perfume. Lembre-se: espelhos, cerâmicas, porcelanas e lâmpadas não entram nessa categoria.

`
},

{
titulo: "Lixeira Vermelha",
texto: `
Reservada para plásticos em geral. É onde você deve descartar garrafas PET, embalagens de produtos de limpeza, sacolas de supermercado, potes de alimentos e tampinhas. O plástico demora centenas de anos para se decompor na natureza, tornando a sua reciclagem essencial para proteger a fauna e a flora do planeta.

`

},

{
titulo: "Lixeira Amarela",	
texto: `
A cor amarela serve para identificar o descarte de metais ferrosos e não-ferrosos. O maior exemplo prático no nosso dia a dia são as latinhas de alumínio de refrigerante e suco. O alumínio tem um alto valor comercial de reciclagem e o processo consome apenas 5% da energia que seria necessária para produzir alumínio do zero.

`
},

{
titulo: "Materiais Recicláveis",
texto: `
São materiais que, após o uso, podem ser transformados em novos produtos através de processos industriais ou artesanais. Os quatro principais tipos são: metal, vidro, papel e plástico. Ao reciclar, reduzimos a extração de matérias-primas da natureza, economizamos água e gastamos muito menos energia elétrica na produção.

`
},
{
titulo: "Benefícios da Reciclagem",	
texto: `
Reciclar traz vantagens econômicas, sociais e ambientais. Ela diminui drasticamente a poluição do solo, do ar e da água. Além disso, a cadeia de reciclagem gera milhares de empregos e renda para catadores e cooperativas de materiais recicláveis, movimentando a economia sustentável.

`
},

{
titulo: "Higienização do Lixo",
texto: `
Antes de jogar qualquer embalagem na lixeira reciclável, é fundamental remover o excesso de resíduos de alimentos ou líquidos (dar uma rápida lavada ou passar um papel). Embalagens muito sujas atraem animais vetores de doenças, geram mau cheiro e podem estragar papéis e papelões que estão limpos no mesmo cesto.

`
},
{
titulo: "Destinação dos Metais",	
texto: `
Todos os objetos feitos de metal (como pregos, parafusos, panelas velhas sem cabo e latas de conserva) vão para a lixeira amarela. Na indústria de reciclagem, esses materiais são fundidos em altíssimas temperaturas e transformados em novas chapas metálicas prontas para virar novos produtos, economizando minério de ferro e bauxita.

`
},

{
titulo: "Atitudes Sustentáveis",
texto: `
Preservar o meio ambiente depende de pequenos hábitos diários. Misturar todo o lixo anula a chance de reaproveitamento. A melhor atitude é praticar a separação correta em casa, reduzir o consumo de itens descartáveis de uso único (como copos de plástico) e apoiar a coleta seletiva do seu bairro ou condomínio.

`
},

];

function mostrarConteudo(indice){

    const conteudo =
        document.getElementById("conteudoExtra");

    conteudo.innerHTML = `

        <h3>${conteudos[indice].titulo}</h3>

        <p>
            ${conteudos[indice].texto.replace(/\n/g,"<br>")}
        </p>

    `;
}
