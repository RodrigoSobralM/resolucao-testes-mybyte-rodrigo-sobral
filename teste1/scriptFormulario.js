const submitButton = document.getElementById("form-button");
const messageDiv = document.getElementById("message");
const input = document.getElementsByClassName("form-input");

// Expressão regular para validar o formato do email
const verificarEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Adiciona um ouvinte de evento ao botão de envio
submitButton.addEventListener("click", function (event) {

  // Previne o comportamento padrão do formulário
  event.preventDefault();

  // Verifica se os campos obrigatórios estão preenchidos e se o email é válido
  if (input[0].value === "" ||input[1].value === "") {
    messageDiv.innerHTML = "Por favor, preencha os campos obrigatórios.";
    messageDiv.style.color = "red";
  } else if (!verificarEmail.test(input[1].value)) {
    messageDiv.innerHTML = "Por favor, insira um email válido.";
    messageDiv.style.color = "red";
  } else {
    messageDiv.innerHTML = "Formulario enviado com sucesso!";
    messageDiv.style.color = "green";
  }
});
