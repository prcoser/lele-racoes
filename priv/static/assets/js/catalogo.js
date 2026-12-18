// Busca, categorias e "Mostrar mais" do catálogo.
// Os produtos já estão no HTML. Este arquivo só esconde, mostra e ordena.
// A busca e a categoria ficam no endereço: /produtos?categoria=racao-gatos&busca=castrado

const POR_VEZ = 48;
const $ = (id) => document.getElementById(id);
const lista = $("lista"), campo = $("busca-texto"), filtros = $("filtros"), mais = $("mais");

const limpa = (t) => t.normalize("NFD").replace(/\p{Mn}/gu, "").toLowerCase();
// "gatos" também acha "gato"
const palavras = (t) => limpa(t).split(/[^a-z0-9,]+/).filter(Boolean).map((p) => (p.length > 3 ? p.replace(/s$/, "") : p));

const produtos = [...lista.children].map((el, ordem) => ({
  el,
  ordem,
  categoria: el.dataset.categoria,
  nome: " " + limpa(el.querySelector(".cartao-nome").textContent),
  busca: " " + el.dataset.busca,
}));

const endereco = new URLSearchParams(location.search);
let categoria = endereco.get("categoria") || "";
let limite = history.state?.limite || POR_VEZ;
campo.value = endereco.get("busca") || "";
if (![...filtros.children].some((b) => b.dataset.categoria === categoria)) categoria = "";

// 2 pontos por palavra no nome, 1 no resto, 0 se faltar alguma
function pontos(p, termos) {
  let total = 0;
  for (const t of termos) {
    if (p.nome.includes(" " + t)) total += 2;
    else if (p.busca.includes(" " + t)) total += 1;
    else return 0;
  }
  return total;
}

function mostra() {
  const termos = palavras(campo.value);
  const achados = produtos
    .filter((p) => !categoria || p.categoria === categoria)
    .map((p) => ({ ...p, pontos: termos.length ? pontos(p, termos) : 1 }))
    .filter((p) => p.pontos)
    .sort((a, b) => b.pontos - a.pontos || a.ordem - b.ordem);

  for (const p of produtos) p.el.hidden = true;
  for (const p of achados.slice(0, limite)) {
    p.el.hidden = false;
    lista.append(p.el);
  }

  for (const b of filtros.children) b.setAttribute("aria-pressed", b.dataset.categoria === categoria);
  $("contagem").textContent = achados.length === 1 ? "1 produto" : `${achados.length} produtos`;
  $("contagem").hidden = !achados.length;
  $("vazio").hidden = achados.length > 0;
  mais.hidden = achados.length <= limite;

  const q = new URLSearchParams();
  if (categoria) q.set("categoria", categoria);
  if (campo.value.trim()) q.set("busca", campo.value.trim());
  history.replaceState({ limite }, "", location.pathname + (q.size ? "?" + q : ""));
}

campo.addEventListener("input", () => {
  limite = POR_VEZ;
  mostra();
});

$("busca").addEventListener("submit", (e) => {
  e.preventDefault();
  campo.blur(); // fecha o teclado do celular
});

filtros.addEventListener("click", (e) => {
  const botao = e.target.closest("button");
  if (!botao) return;
  categoria = botao.dataset.categoria;
  limite = POR_VEZ;
  mostra();
});

mais.addEventListener("click", () => {
  const primeiroNovo = limite;
  limite += POR_VEZ;
  mostra();
  lista.querySelectorAll(".cartao:not([hidden])")[primeiroNovo]?.focus({ preventScroll: true });
});

filtros.hidden = false;
mostra();
const ativo = filtros.querySelector('[aria-pressed="true"]');
filtros.scrollLeft = ativo.offsetLeft - filtros.offsetLeft - 20;
