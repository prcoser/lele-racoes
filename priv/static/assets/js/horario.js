// Aviso "Aberto agora" ou "Fechado agora", no fuso de Vila Velha.
// Para mudar o horário da loja, edite a lista #horario em home.html.heex.

// lê as três linhas do quadro de horário: segunda a sexta, sábado e domingo
function horario(quadro) {
  const textos = [...quadro.querySelectorAll("dd")].map((d) => d.textContent);
  const faixas = textos.map((t) => {
    const m = [...t.matchAll(/(\d{1,2})\s*[h:]\s*(\d{2})?/g)].map((x) => ({ min: x[1] * 60 + Number(x[2] || 0), txt: x[0].trim() }));
    return m.length > 1 ? m : null;
  });
  const dia = (d) => faixas[d === 0 ? 2 : d === 6 ? 1 : 0];
  if (!faixas.some(Boolean)) return { lojaAgora: "", lojaDepois: "" };
  const partes = {};
  new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .formatToParts(new Date()).forEach((p) => { partes[p.type] = p.value; });
  const d = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(partes.weekday);
  const agora = Number(partes.hour) * 60 + Number(partes.minute), hoje = dia(d);
  if (hoje && agora >= hoje[0].min && agora < hoje[1].min) return { lojaAgora: "Aberto agora", lojaDepois: `, até ${hoje[1].txt}` };
  if (hoje && agora < hoje[0].min) return { lojaAgora: "Fechado agora", lojaDepois: `, abre hoje às ${hoje[0].txt}` };
  let n = 1;
  while (!dia((d + n) % 7)) n++;
  const quando = n === 1 ? "amanhã" : ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"][(d + n) % 7];
  return { lojaAgora: "Fechado agora", lojaDepois: `, abre ${quando} às ${dia((d + n) % 7)[0].txt}` };
}

const [agora, depois] = document.getElementById("status-loja").children;

function atualiza() {
  const { lojaAgora, lojaDepois } = horario(document.getElementById("horario"));
  agora.textContent = lojaAgora;
  depois.textContent = lojaDepois;
}

atualiza();
setInterval(atualiza, 30000);
