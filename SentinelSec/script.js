"use strict";

// MENU PARA CELULAR

const botaoMenu = document.getElementById("menu-mobile");
const menuLinks = document.getElementById("menu-links");

botaoMenu.addEventListener("click", () => {
  const estaAberto = botaoMenu.getAttribute("aria-expanded") === "true";

  botaoMenu.setAttribute("aria-expanded", String(!estaAberto));
  botaoMenu.setAttribute(
    "aria-label",
    estaAberto ? "Abrir menu" : "Fechar menu",
  );

  menuLinks.hidden = estaAberto;
});

menuLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuLinks.hidden = true;
    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.setAttribute("aria-label", "Abrir menu");
  });
});

// VERIFICADOR DIDÁTICO DE SENHA

const campoSenha = document.getElementById("senha");
const botaoMostrarSenha = document.getElementById("mostrar-senha");
const barraProgresso = document.getElementById("barra-progresso");
const resultadoSenha = document.getElementById("resultado-senha");

function avaliarSenha(senha) {
  if (senha.length === 0) {
    return {
      pontos: 0,
      mensagem: "A avaliação aparecerá aqui.",
    };
  }

  let pontos = 0;

  if (senha.length >= 8) pontos++;
  if (senha.length >= 12) pontos++;
  if (/[a-z]/.test(senha) && /[A-Z]/.test(senha)) pontos++;
  if (/\d/.test(senha)) pontos++;
  if (/[^a-zA-Z0-9]/.test(senha)) pontos++;

  let mensagem;

  if (senha.length < 8 || pontos <= 2) {
    mensagem = "Senha fraca — experimente uma combinação maior e variada.";
  } else if (pontos <= 3) {
    mensagem = "Senha razoável — considere aumentar o comprimento.";
  } else {
    mensagem = "Boa combinação pelos critérios demonstrados!";
  }

  return { pontos, mensagem };
}

campoSenha.addEventListener("input", () => {
  const avaliacao = avaliarSenha(campoSenha.value);

  const porcentagem = (avaliacao.pontos / 5) * 100;

  barraProgresso.style.width = `${porcentagem}%`;
  resultadoSenha.textContent = avaliacao.mensagem;

  if (campoSenha.value.length === 0) {
    barraProgresso.style.backgroundColor = "transparent";
    return;
  }

  if (avaliacao.pontos <= 2 || campoSenha.value.length < 8) {
    barraProgresso.style.backgroundColor = "#FF7373";
  } else if (avaliacao.pontos <= 3) {
    barraProgresso.style.backgroundColor = "#F4C95D";
  } else {
    barraProgresso.style.backgroundColor = "#39D98A";
  }
});

botaoMostrarSenha.addEventListener("click", () => {
  const estaOculta = campoSenha.type === "password";

  campoSenha.type = estaOculta ? "text" : "password";

  botaoMostrarSenha.textContent = estaOculta ? "Ocultar" : "Mostrar";
  botaoMostrarSenha.setAttribute(
    "aria-label",
    estaOculta ? "Ocultar senha" : "Mostrar senha",
  );
});

// QUIZ DE PHISHING

const alternativas = document.querySelectorAll(".alternativa");
const resultadoQuiz = document.getElementById("resultado-quiz");
const botaoReiniciarQuiz = document.getElementById("reiniciar-quiz");

alternativas.forEach((botao) => {
  botao.addEventListener("click", () => {
    const acertou = botao.dataset.resposta === "certa";

    alternativas.forEach((alternativa) => {
      alternativa.disabled = true;

      if (alternativa.dataset.resposta === "certa") {
        alternativa.classList.add("correto");
      }
    });

    if (acertou) {
      resultadoQuiz.textContent =
        "Correto! Verifique o remetente e confirme a solicitação por um canal oficial.";
      resultadoQuiz.style.color = "#39D98A";
    } else {
      resultadoQuiz.textContent =
        "Não é a melhor escolha. Evite links suspeitos e nunca informe sua senha por e-mail.";
      resultadoQuiz.style.color = "#FF7373";

      botao.classList.add("incorreto");
    }
  });
});

botaoReiniciarQuiz.addEventListener("click", () => {
  alternativas.forEach((alternativa) => {
    alternativa.disabled = false;
    alternativa.classList.remove("correto", "incorreto");
  });

  resultadoQuiz.textContent = "Escolha uma alternativa.";
  resultadoQuiz.style.color = "";
});

// FORMULÁRIO DE CONTATO

const formulario = document.getElementById("form-contato");
const statusFormulario = document.getElementById("status-formulario");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  if (!formulario.checkValidity()) {
    formulario.reportValidity();
    return;
  }

  const dados = new FormData(formulario);
  const nome = String(dados.get("nome")).trim();

  statusFormulario.textContent = `Obrigado, ${nome}! A demonstração do formulário foi concluída.`;
  statusFormulario.style.color = "#39D98A";

  formulario.reset();
});

// ANO AUTOMÁTICO NO RODAPÉ

document.getElementById("ano").textContent = new Date().getFullYear();
