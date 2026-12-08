
const botaoEntrar = document.getElementById("botaoEntrar");
const campoEmail = document.getElementById("email");
const campoSenha = document.getElementById("senha");
const mensagemErro = document.getElementById("mensagemErro");

botaoEntrar.addEventListener("click", (event) => {
  event.preventDefault();

  const usuario = campoEmail.value.trim();
  const senha = campoSenha.value;

  if (usuario === "kennor@gmail.com" && senha === "senha123") {
    mensagemErro.textContent = "";
    window.location.href = "../public/index.html";
  } else {
    mensagemErro.textContent = "Usuário ou senha incorretos. Tente novamente.";
  }
});

// Limpa a mensagem quando começar a digitar novamente
[campoEmail, campoSenha].forEach((campo) => {
  campo.addEventListener("input", () => {
    mensagemErro.textContent = "";
  });
});