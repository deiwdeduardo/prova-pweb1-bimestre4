const form = document.getElementById("form-matricula");
const nomeInput = document.getElementById("nome");
const cpfInput = document.getElementById("cpf");
const emailInput = document.getElementById("email");
const dataNascimentoInput = document.getElementById("data-nascimento");
const cursoSelect = document.getElementById("curso");
const regulamentoCheckbox = document.getElementById("regulamento");
const mensagemSucesso = document.getElementById("mensagem-sucesso");

function limparEstado(elemento, erroElemento) {
  if (elemento) {
    elemento.classList.remove("erro");
  }
  if (erroElemento) {
    erroElemento.textContent = "";
  }
}

function mostrarErro(elemento, erroElemento, mensagem) {
  if (elemento) {
    elemento.classList.add("erro");
  }
  if (erroElemento) {
    erroElemento.textContent = mensagem;
  }
}

function validarNomeCompleto() {
  const erroEl = document.getElementById("erro-nome");
  const valor = nomeInput.value.trim().replace(/\s+/g, " ");
  const partes = valor ? valor.split(" ") : [];

  if (!valor) {
    mostrarErro(nomeInput, erroEl, "Erro no campo Nome completo: o campo é obrigatório.");
    return false;
  }

  if (partes.length < 2 || partes.some((parte) => parte.length < 2)) {
    mostrarErro(
      nomeInput,
      erroEl,
      "Erro no campo Nome completo: informe nome e sobrenome (pelo menos duas palavras)."
    );
    return false;
  }

  limparEstado(nomeInput, erroEl);
  return true;
}

function validarCPF() {
  const erroEl = document.getElementById("erro-cpf");
  const valor = cpfInput.value.trim();
  const formatoValido = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(valor);

  if (!valor) {
    mostrarErro(cpfInput, erroEl, "Erro no campo CPF: o campo é obrigatório.");
    return false;
  }

  if (!formatoValido) {
    mostrarErro(
      cpfInput,
      erroEl,
      "Erro no campo CPF: use exatamente o formato 000.000.000-00."
    );
    return false;
  }

  limparEstado(cpfInput, erroEl);
  return true;
}

function validarEmail() {
  const erroEl = document.getElementById("erro-email");
  const valor = emailInput.value.trim();
  // Exige texto antes de @, domínio com ponto e sem espaços
  const formatoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);

  if (!valor) {
    mostrarErro(emailInput, erroEl, "Erro no campo E-mail: o campo é obrigatório.");
    return false;
  }

  if (!formatoValido) {
    mostrarErro(
      emailInput,
      erroEl,
      "Erro no campo E-mail: informe um e-mail válido contendo @ e ponto (ex.: nome@dominio.com)."
    );
    return false;
  }

  limparEstado(emailInput, erroEl);
  return true;
}

function calcularIdade(dia, mes, ano) {
  const hoje = new Date();
  let idade = hoje.getFullYear() - ano;
  const mesAtual = hoje.getMonth() + 1;
  const diaAtual = hoje.getDate();

  if (mesAtual < mes || (mesAtual === mes && diaAtual < dia)) {
    idade--;
  }

  return idade;
}

function validarDataNascimento() {
  const erroEl = document.getElementById("erro-data-nascimento");
  const valor = dataNascimentoInput.value.trim();
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(valor);

  if (!valor) {
    mostrarErro(
      dataNascimentoInput,
      erroEl,
      "Erro no campo Data de nascimento: o campo é obrigatório (dd/mm/aaaa)."
    );
    return false;
  }

  if (!match) {
    mostrarErro(
      dataNascimentoInput,
      erroEl,
      "Erro no campo Data de nascimento: use o formato dd/mm/aaaa."
    );
    return false;
  }

  const dia = Number(match[1]);
  const mes = Number(match[2]);
  const ano = Number(match[3]);
  const dataObj = new Date(ano, mes - 1, dia);

  const dataCalendarioValida =
    dataObj.getFullYear() === ano &&
    dataObj.getMonth() === mes - 1 &&
    dataObj.getDate() === dia;

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  if (!dataCalendarioValida || dataObj > hoje || ano < 1900) {
    mostrarErro(
      dataNascimentoInput,
      erroEl,
      "Erro no campo Data de nascimento: informe uma data válida no formato dd/mm/aaaa."
    );
    return false;
  }

  const idade = calcularIdade(dia, mes, ano);
  if (idade < 16) {
    mostrarErro(
      dataNascimentoInput,
      erroEl,
      "Erro no campo Data de nascimento: o aluno deve ter 16 anos ou mais."
    );
    return false;
  }

  limparEstado(dataNascimentoInput, erroEl);
  return true;
}

function validarCurso() {
  const erroEl = document.getElementById("erro-curso");
  const valor = cursoSelect.value;

  if (!valor) {
    mostrarErro(cursoSelect, erroEl, "Erro no campo Curso: é obrigatório escolher um curso.");
    return false;
  }

  limparEstado(cursoSelect, erroEl);
  return true;
}

function validarTurno() {
  const erroEl = document.getElementById("erro-turno");
  const turnoSelecionado = document.querySelector('input[name="turno"]:checked');

  if (!turnoSelecionado) {
    mostrarErro(null, erroEl, "Erro no campo Turno: escolha Manhã, Tarde ou Noite.");
    return false;
  }

  limparEstado(null, erroEl);
  return true;
}

function validarRegulamento() {
  const erroEl = document.getElementById("erro-regulamento");

  if (!regulamentoCheckbox.checked) {
    mostrarErro(
      regulamentoCheckbox,
      erroEl,
      "Erro no campo Aceite do regulamento: a caixa precisa estar marcada."
    );
    return false;
  }

  limparEstado(regulamentoCheckbox, erroEl);
  return true;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  mensagemSucesso.textContent = "";
  mensagemSucesso.classList.remove("visivel");

  const nomeValido = validarNomeCompleto();
  const cpfValido = validarCPF();
  const emailValido = validarEmail();
  const dataValida = validarDataNascimento();
  const cursoValido = validarCurso();
  const turnoValido = validarTurno();
  const regulamentoValido = validarRegulamento();

  const tudoValido =
    nomeValido &&
    cpfValido &&
    emailValido &&
    dataValida &&
    cursoValido &&
    turnoValido &&
    regulamentoValido;

  if (tudoValido) {
    const nomeFormatado = nomeInput.value.trim().replace(/\s+/g, " ");
    const cursoEscolhido = cursoSelect.value;
    const turnoEscolhido = document.querySelector('input[name="turno"]:checked').value;

    mensagemSucesso.textContent = `Matrícula realizada com sucesso! Bem-vindo(a), ${nomeFormatado}, ao curso de ${cursoEscolhido} (${turnoEscolhido}).`;
    mensagemSucesso.classList.add("visivel");
  }
});