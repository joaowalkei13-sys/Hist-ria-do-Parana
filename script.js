// MENSAGEM DO BOTÃO SAIBA MAIS
function mostrarMensagem() {
  alert(
    "As imigrações foram fundamentais para a formação cultural, econômica e social do Paraná! " +
    "Navegue pelas seções para ver fotos, detalhes das cidades e testar seus conhecimentos no quiz."
  );
}

// BOTÃO VOLTAR AO TOPO
const botaoTopo = document.getElementById("topo");

window.addEventListener("scroll", function() {
  if (window.scrollY > 400) {
    botaoTopo.style.display = "block";
  } else {
    botaoTopo.style.display = "none";
  }
});

botaoTopo.addEventListener("click", function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// RODAPÉ COM ANO DINÂMICO
const ano = new Date().getFullYear();
const footer = document.querySelector("footer p");
if (footer) {
  footer.innerHTML += " | © " + ano;
}

// PERGUNTAS DO QUIZ INTERATIVO
const perguntasQuiz = [
  {
    pergunta: "1. Qual fator atriu fortemente os imigrantes japoneses para o Norte do Paraná?",
    opcoes: [
      "A busca por minas de ouro",
      "A 'Terra Roxa' fértil e a expansão da cafeicultura",
      "O clima gelado semelhante ao do Japão",
      "A contratação exclusiva para indústrias de aço"
    ],
    correta: 1
  },
  {
    pergunta: "2. Qual povo teve participação decisiva no planejamento ferroviário e urbano em Londrina?",
    opcoes: [
      "Ingleses",
      "Italianos",
      "Espanhóis",
      "Holandeses"
    ],
    correta: 0
  },
  {
    pergunta: "3. Prudentópolis é conhecida nacionalmente pela forte preservação de qual cultura?",
    opcoes: [
      "Alemã",
      "Japonesa",
      "Ucraniana",
      "Italiana"
    ],
    correta: 2
  },
  {
    pergunta: "4. Qual das cidades abaixo é uma importante referência da imigração e cooperativismo holandês?",
    opcoes: [
      "Carambeí",
      "Paranaguá",
      "Maringá",
      "Curitiba"
    ],
    correta: 0
  }
];

let indicePerguntaAtual = 0;
let pontuacao = 0;

function carregarPergunta() {
  const q = perguntasQuiz[indicePerguntaAtual];
  document.getElementById("quiz-pergunta").textContent = q.pergunta;
  
  const containerOpcoes = document.getElementById("quiz-opcoes");
  containerOpcoes.innerHTML = "";
  document.getElementById("quiz-feedback").textContent = "";
  document.getElementById("btn-proxima").style.display = "none";

  q.opcoes.forEach((opcao, idx) => {
    const btn = document.createElement("button");
    btn.className = "btn-opcao";
    btn.textContent = opcao;
    btn.onclick = () => verificarResposta(idx, btn);
    containerOpcoes.appendChild(btn);
  });
}

function verificarResposta(indiceSelecionado, botaoClicado) {
  const q = perguntasQuiz[indicePerguntaAtual];
  const feedback = document.getElementById("quiz-feedback");
  const todosBotoes = document.querySelectorAll(".btn-opcao");

  // Desabilita todos os botões após a escolha
  todosBotoes.forEach(b => b.disabled = true);

  // Destaca a opção correta em VERDE
  todosBotoes[q.correta].classList.add("correta");

  if (indiceSelecionado === q.correta) {
    feedback.textContent = "✨ Resposta Correta!";
    feedback.style.color = "#28a745";
    pontuacao++;
  } else {
    // Destaca a opção errada escolhida em VERMELHO
    botaoClicado.classList.add("incorreta");
    feedback.textContent = "❌ Resposta Incorreta!";
    feedback.style.color = "#dc3545";
  }

  document.getElementById("btn-proxima").style.display = "inline-block";
}

function proximaPergunta() {
  indicePerguntaAtual++;
  if (indicePerguntaAtual < perguntasQuiz.length) {
    carregarPergunta();
  } else {
    document.getElementById("quiz-container").innerHTML = `
      <h3>🎉 Quiz Concluído!</h3>
      <p style="font-size: 18px; margin-top: 10px;">Você acertou <strong>${pontuacao}</strong> de <strong>${perguntasQuiz.length}</strong> perguntas.</p>
      <button onclick="reiniciarQuiz()" style="margin-top: 15px;">Tentar Novamente 🔄</button>
    `;
  }
}

function reiniciarQuiz() {
  indicePerguntaAtual = 0;
  pontuacao = 0;
  document.getElementById("quiz-container").innerHTML = `
    <p id="quiz-pergunta" class="quiz-pergunta-texto"></p>
    <div id="quiz-opcoes" class="quiz-opcoes-grid"></div>
    <div id="quiz-feedback" class="quiz-feedback"></div>
    <button id="btn-proxima" onclick="proximaPergunta()" style="display:none; margin-top: 15px;">Próxima Pergunta ➔</button>
  `;
  carregarPergunta();
}

window.addEventListener("DOMContentLoaded", carregarPergunta);