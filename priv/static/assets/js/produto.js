// Troca a foto e a mensagem do WhatsApp quando a opção muda.

const opcoes = document.getElementById("opcoes");

function escolhe() {
  const { foto, desenho, whatsapp } = opcoes.querySelector("input:checked").dataset;
  const figura = document.querySelector("#produto-figura .figura");
  figura.classList.toggle("figura-desenho", !foto);
  figura.querySelector("img").src = foto || desenho;
  document.getElementById("sem-foto").hidden = Boolean(foto);
  document.getElementById("consultar").href = whatsapp;
}

if (opcoes) {
  // começa pela primeira opção com foto, a mesma que aparece no cartão
  const comFoto = opcoes.querySelector("input[data-foto]");
  if (comFoto) comFoto.checked = true;
  opcoes.addEventListener("change", escolhe);
  escolhe();
}
