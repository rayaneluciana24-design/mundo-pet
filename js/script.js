// Funções de interação e validação do site Mundo Pet
document.addEventListener("DOMContentLoaded", function () {
  const ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();

  // Saudação muda conforme o horário do dispositivo do visitante.
  const saudacao = document.getElementById("saudacao");
  if (saudacao) {
    const hora = new Date().getHours();
    let mensagem = "Olá! Seja bem-vindo(a) ao Mundo Pet.";
    if (hora >= 5 && hora < 12) mensagem = "Bom dia! Que tal cuidar do seu melhor amigo hoje?";
    else if (hora >= 12 && hora < 18) mensagem = "Boa tarde! Estamos prontos para receber seu pet.";
    else mensagem = "Boa noite! Obrigado por visitar o Mundo Pet.";
    saudacao.textContent = mensagem;
  }

  // Impede a seleção de datas anteriores ao dia atual.
  const campoData = document.getElementById("data");
  if (campoData) {
    const hoje = new Date();
    const anoAtual = hoje.getFullYear();
    const mesAtual = String(hoje.getMonth() + 1).padStart(2, "0");
    const diaAtual = String(hoje.getDate()).padStart(2, "0");
    campoData.min = `${anoAtual}-${mesAtual}-${diaAtual}`;
  }

  // Máscara simples para facilitar a digitação do CPF.
  const cpf = document.getElementById("cpf");
  if (cpf) {
    cpf.addEventListener("input", function () {
      let valor = cpf.value.replace(/\D/g, "").slice(0, 11);
      valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
      valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
      valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
      cpf.value = valor;
    });
  }

  const form = document.getElementById("bookingForm");
  const resultado = document.getElementById("resultado");
  if (form) {
    form.addEventListener("submit", function (evento) {
      evento.preventDefault();
      form.classList.add("was-validated");

      const horario = document.getElementById("horario");
      const horarioValido = horario.value >= "08:00" && horario.value <= "18:00";
      horario.setCustomValidity(horarioValido ? "" : "Escolha um horário entre 08:00 e 18:00.");

      if (!form.checkValidity()) {
        resultado.classList.add("d-none");
        form.reportValidity();
        return;
      }

      const nomePet = document.getElementById("pet").value.trim();
      const servico = document.getElementById("servico").value;
      const modalidade = document.getElementById("modalidade").value;
      const data = document.getElementById("data").value;
      const hora = document.getElementById("horario").value;
      const dataFormatada = data.split("-").reverse().join("/");
      resultado.textContent = `Solicitação registrada para ${nomePet}: ${servico}, ${modalidade}, em ${dataFormatada} às ${hora}. Esta é uma confirmação demonstrativa; entre em contato com o petshop para confirmar a disponibilidade.`;
      resultado.classList.remove("d-none");
      resultado.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
});
