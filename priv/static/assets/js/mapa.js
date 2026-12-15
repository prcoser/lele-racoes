// Mapa interativo da seção "Onde fica".
// O HTML dele está em home.html.heex. Os atributos data-mapa marcam o que este arquivo atualiza.

// Ruas em volta da loja (IBGE, base cartográfica BC100 do Espírito Santo, 2018).
// Cada esquina em metros a partir da loja (x para leste, y para o sul); cada rua liga duas esquinas.
const ESQUINAS = "24,517 -108,375 183,365 315,508 -56,326 74,463 342,483 209,342 368,458 238,317 129,416 -2,273 27,247 156,391 292,267 422,409 -141,335 452,381 316,244 -28,301 104,438 52,223 -456,431 -388,367 479,357 346,216 -314,449 81,197 508,331 425,247 -89,290 390,438 387,422 266,290 106,174 -266,409 -339,320 -475,274 -160,157 -289,273 -211,365 -208,375 -207,393 -131,131 -449,201 262,235 -238,227 -104,105 188,101 -419,134 -79,82 216,74 369,195 48,160 -37,77 -51,57 -187,181 -367,87 -428,142 -25,32 132,153 398,168 431,203 -222,94 -240,124 459,179 425,143 -459,101 -555,-5 -199,58 161,125 230,263 88,97 91,73 100,60 454,119 320,-24 -179,23 57,-43 -469,179 -499,-60 -316,40 -162,-7 240,51 84,-67 268,25 107,-88 294,0 -124,-75 28,-17 3,6 138,-116 -288,14 262,-28 230,-68 163,-140 -262,-10 -438,-89 191,-165 -238,-35 -75,-185 -144,-39 -209,-60 -49,-209 -104,-159 -309,-65 -396,-151 -187,-82 -21,-235 -156,-110 6,-258 -340,-204 -234,-300 60,-310 -471,-345 -289,-250 -504,-273 -528,-295 -442,-106 -179,-352 34,-283 -420,-393 -253,-283 -126,-401 -364,-443 -229,-305 -70,-450 -309,-496 -1226,350 -1094,493 -1041,444 -1173,303 -1280,400 -801,485 -932,345 -988,395 -1122,253 -641,337 -538,447 -510,371 -695,386 -824,244 -1273,299 -879,295 -750,388 -1066,202 -587,287 -771,194 -1203,266 -998,171 -1140,236 -923,137 -533,239 -718,146 -572,274 -853,107 -665,95 -782,74 -608,44 -714,40 -643,7 -575,-25 -473,-156 -513,-204 -530,-219 -581,-247 -605,-489 -712,-388 -918,-457 -863,-416 -779,-304 -687,-246 -765,-340 -896,-481 -657,-438 948,413 912,356 598,485 947,332 984,390 1109,311 623,468 755,441 892,325 529,311 654,443 1190,438 1147,374 684,420 557,283 922,296 714,400 584,257 1274,289 1068,250 1235,226 1031,189 1194,168 906,273 1360,148 869,214 990,127 1156,107 1320,86 1116,45 1282,25 1241,-37 1366,-117 -841,-530 -552,-537 -258,-543 -789,-576 -498,-587 -201,-596 -972,-565 -734,-629 -442,-637 -275,-531 -682,-677 -388,-686 -1041,-540 -1010,-505 -608,-713 -317,-726 -368,-831 -537,-741 -6,808 122,945 417,941 284,798 174,898 47,761 337,749 471,893 365,725 499,868 -62,857 100,709 231,847 639,830 668,794 685,799 730,827 156,659 -733,885 -834,779 567,803 621,852 525,843 393,702 297,707 -687,842 -778,720 -626,787 614,758 654,790 446,660 356,660 -732,669 -574,738 -773,709 796,485 777,504 417,622 206,609 -683,619 -518,686 -627,570 -463,640 261,558 235,583 -511,592 -409,588 -595,542 -577,542 -560,530 307,663 165,509 452,598 288,533 -453,540 -356,539 478,576 499,561 -508,480 536,532 -430,520 -391,501 -337,521 -289,474 415,457 565,510 -265,453 -247,431 -359,483 -750,437".split(" ").map((p) => p.split(",").map(Number));
const RUAS = "0,1 2,3 4,5 6,7 8,9 10,11 12,13 2,13 14,15 1,16 1,4 17,18 19,20 2,21 2,7 22,23 24,25 23,26 7,27 7,9 28,29 4,30 4,19 31,32 32,33 9,34 9,33 35,36 23,37 23,36 19,38 11,19 39,40 40,41 41,42 16,42 14,33 11,43 11,12 36,44 36,39 14,45 14,18 16,46 16,30 12,47 12,21 18,48 18,25 39,49 39,46 21,50 21,27 25,51 25,52 27,53 53,54 54,55 27,34 30,56 46,57 46,56 44,58 34,59 34,60 61,62 38,63 38,43 38,56 56,64 65,66 49,67 67,68 49,57 49,58 43,69 43,47 45,70 45,71 60,71 60,72 72,73 73,74 60,70 75,76 66,75 47,77 47,50 48,78 48,51 48,70 58,79 70,74 57,80 57,81 50,82 50,55 52,83 52,61 51,84 51,83 61,85 61,66 83,86 83,85 64,81 63,64 66,87 59,88 89,90 59,90 55,59 85,91 85,87 63,92 63,69 87,93 93,94 94,95 76,87 69,96 69,77 74,89 81,97 81,92 76,98 77,99 77,82 78,100 78,84 78,89 92,96 55,101 82,102 82,101 84,103 84,86 89,104 96,105 105,106 96,99 101,107 88,101 86,108 86,91 88,109 91,110 91,95 99,102 102,111 102,107 104,112 100,104 104,109 98,113 95,98 107,109 100,103 111,114 111,115 106,111 106,116 116,117 106,118 103,119 103,108 95,120 109,115 108,110 115,121 112,122 115,122 110,123 110,120 113,120 112,124 119,125 112,125 113,126 114,121 119,127 119,123 128,129 130,131 128,132 133,134 135,136 134,135 137,138 138,139 140,141 137,140 22,139 128,142 128,131 143,144 134,145 134,143 139,146 37,139 137,147 137,146 131,148 131,136 143,149 141,143 136,150 136,145 141,151 141,147 37,152 37,44 146,153 152,154 146,154 142,148 145,149 145,150 147,155 147,153 44,79 148,150 149,151 152,156 79,152 153,157 153,156 151,155 79,158 156,159 156,158 155,157 158,160 68,158 157,159 68,161 68,80 159,160 80,97 80,161 160,161 97,118 118,162 162,163 163,164 164,165 114,166 114,117 165,167 117,165 168,169 169,170 170,171 171,172 172,173 167,172 117,174 175,176 24,177 17,24 178,179 179,180 28,181 24,28 182,183 184,185 28,184 186,187 188,189 62,184 184,189 183,190 176,183 191,192 180,187 187,193 65,189 189,192 176,178 75,192 180,194 180,195 178,190 178,194 193,195 194,196 194,197 190,198 195,197 195,199 62,65 198,200 200,201 196,198 196,201 196,202 197,202 197,203 201,204 202,204 202,205 204,206 205,206 206,207 167,208 167,174 121,209 121,124 123,210 123,126 174,211 166,174 124,212 124,127 126,213 173,214 173,208 168,173 166,215 166,209 127,216 210,217 127,217 208,211 215,218 209,218 209,212 216,219 210,219 210,213 220,221 168,221 211,215 212,222 212,216 213,223 223,224 216,225 226,227 228,229 230,231 232,233 234,235 226,236 237,238 229,238 239,240 240,241 241,242 226,231 229,243 229,232 244,245 246,247 248,249 246,248 231,237 232,250 232,234 251,252 251,253 234,249 254,255 239,255 246,256 246,254 237,243 249,257 249,256 253,258 253,259 252,260 258,260 261,262 254,262 256,263 0,243 243,264 259,265 259,266 258,265 250,264 250,257 266,267 266,268 265,267 257,269 257,263 5,264 264,270 268,271 268,272 267,273 273,274 274,275 270,276 20,277 270,277 269,270 3,263 263,278 10,269 269,279 0,5 272,280 272,281 271,275 271,280 182,261 6,278 278,282 3,6 3,279 5,20 8,282 282,283 6,8 13,279 280,284 15,285 280,286 286,287 140,275 138,275 275,284 281,287 281,288 288,289 283,290 31,290 283,285 8,31 285,291 10,13 10,20 138,284 22,284 26,289 289,292 292,293 22,287 287,294 26,294 133,295 17,291 177,291 15,31 140,295 177,181 181,185 143,295 182,191 26,35 185,188 35,293 42,293 188,191".split(" ").map((p) => p.split(",").map(Number));
const AVENIDA = [274, 275, 284, 22, 23, 36, 39, 46, 56, 38, 43, 47, 50, 55, 59, 90, 89, 78, 84, 86, 91, 95, 98];
const LOJA = 90;
const ZOOM = { min: 0.7, max: 4.5 };

class Mapa {
  state = { vista: null, larg: 840, alt: 720, voce: null, rota: null, passos: Infinity };

  constructor(secao) {
    this.partes = {};
    secao.querySelectorAll("[data-mapa]").forEach((el) => { this.partes[el.dataset.mapa] = el; });
    const { centralizar, aproximar, afastar } = this.partes;
    centralizar.addEventListener("click", () => this.vaiPara(this.inicio(), true));
    aproximar.addEventListener("click", () => this.vaiPara({ s: this.limita(this.vista().s * 1.6) }));
    afastar.addEventListener("click", () => this.vaiPara({ s: this.limita(this.vista().s / 1.6) }));

    const ruas = secao.querySelector("#mapa-ruas");
    this.state.larg = ruas.offsetWidth || this.state.larg;
    this.state.alt = ruas.offsetHeight || this.state.alt;
    this.desenhaRuas();
    this.desenha();
    this.prende(ruas);
  }

  setState(novo) {
    Object.assign(this.state, novo);
    this.desenha();
  }

  // ---------- mapa: preparo ----------
  malha() {
    if (this.pronta) return this.pronta;
    const E = ESQUINAS, viz = E.map(() => []);
    const faixas = [[], [], [], []];
    for (const [a, b] of RUAS) {
      const d = Math.hypot(E[a][0] - E[b][0], E[a][1] - E[b][1]);
      viz[a].push([b, d]);
      viz[b].push([a, d]);
      const longe = Math.hypot((E[a][0] + E[b][0]) / 2, (E[a][1] + E[b][1]) / 2);
      faixas[longe < 640 ? 0 : longe < 800 ? 1 : longe < 960 ? 2 : 3].push(`M${E[a]}L${E[b]}`);
    }
    // caminho mais curto da loja até cada esquina
    const dist = E.map(() => Infinity), volta = E.map(() => -1), feito = new Set();
    dist[LOJA] = 0;
    for (;;) {
      let u = -1;
      for (let i = 0; i < E.length; i++) if (!feito.has(i) && dist[i] < Infinity && (u < 0 || dist[i] < dist[u])) u = i;
      if (u < 0) break;
      feito.add(u);
      for (const [v, d] of viz[u]) if (dist[u] + d < dist[v]) { dist[v] = dist[u] + d; volta[v] = u; }
    }
    const av = AVENIDA.map((i) => E[i]), p = av[0], q = av[av.length - 1];
    this.pronta = {
      dist, volta,
      faixas: faixas.map((f) => f.join("")),
      avenida: "M" + av.join("L"),
      giro: (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI,
    };
    return this.pronta;
  }
  rotaDe(p) {
    const E = ESQUINAS, { dist, volta } = this.malha();
    let m = null;
    for (const [a, b] of RUAS) {
      if (dist[a] === Infinity) continue;
      const vx = E[b][0] - E[a][0], vy = E[b][1] - E[a][1];
      const t = Math.max(0, Math.min(1, ((p.x - E[a][0]) * vx + (p.y - E[a][1]) * vy) / (vx * vx + vy * vy)));
      const x = E[a][0] + t * vx, y = E[a][1] + t * vy, d = Math.hypot(p.x - x, p.y - y);
      if (!m || d < m.d) m = { d, a, b, x, y };
    }
    const da = Math.hypot(m.x - E[m.a][0], m.y - E[m.a][1]) + dist[m.a];
    const db = Math.hypot(m.x - E[m.b][0], m.y - E[m.b][1]) + dist[m.b];
    const pontos = [[m.x, m.y]];
    for (let n = da <= db ? m.a : m.b; n !== -1; n = volta[n]) pontos.push(E[n]);
    return { pontos, metros: Math.min(da, db) };
  }
  // pegadas ao longo do caminho, sempre do mesmo tamanho na tela
  pegadas(pontos, s, folga) {
    const passo = 27, lista = [];
    let falta = folga, lado = 1;
    for (let i = 1; i < pontos.length; i++) {
      const [ax, ay] = pontos[i - 1], [bx, by] = pontos[i];
      const c = Math.hypot(bx - ax, by - ay) * s, g = Math.atan2(by - ay, bx - ax);
      while (falta <= c) {
        const t = falta / c, fx = Math.cos(g), fy = Math.sin(g);
        lista.push([(ax + (bx - ax) * t) * s - fy * 5.5 * lado, (ay + (by - ay) * t) * s + fx * 5.5 * lado, fx, fy]);
        lado = -lado;
        falta += passo;
      }
      falta -= c;
    }
    return lista.filter(([x, y]) => Math.hypot(x, y) > 20);
  }
  desenhaPata([x, y, fx, fy]) {
    // bolinhas: [à frente, para o lado, raio]
    const partes = [[-1.8, 0, 4.1], [-3.8, -2.7, 2.8], [-3.8, 2.7, 2.8], [2.4, -6.3, 2], [5.7, -2.5, 2.2], [5.7, 2.5, 2.2], [2.4, 6.3, 2]];
    return partes.map(([f, l, r]) => {
      const px = x + fx * f - fy * l, py = y + fy * f + fx * l;
      return `M${(px - r).toFixed(1)} ${py.toFixed(1)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
    }).join("");
  }

  // ---------- mapa: movimento ----------
  baixo() { return this.state.alt < 600; }
  inicio() {
    if (this.state.larg < 520) return { s: 1.05, cx: 24, cy: -26 };
    return this.baixo() ? { s: 1.1, cx: 40, cy: -14 } : { s: 1.2, cx: 40, cy: 8 };
  }
  vista() { return this.state.vista || this.inicio(); }
  limita(s) { return Math.max(ZOOM.min, Math.min(ZOOM.max, s)); }
  dentro(v) { return { ...v, cx: Math.max(-720, Math.min(680, v.cx)), cy: Math.max(-620, Math.min(620, v.cy)) }; }
  calmo() { return typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  vaiPara(alvo, solta) {
    cancelAnimationFrame(this.quadro);
    const de = this.vista(), ate = this.dentro({ ...de, ...alvo });
    if (this.calmo()) return this.setState({ vista: solta ? null : ate });
    let t0 = 0;
    const anda = (t) => {
      t0 = t0 || t;
      const k = Math.min(1, (t - t0) / 280), e = 1 - Math.pow(1 - k, 3);
      const meio = { s: de.s * Math.pow(ate.s / de.s, e), cx: de.cx + (ate.cx - de.cx) * e, cy: de.cy + (ate.cy - de.cy) * e };
      this.setState({ vista: k < 1 || !solta ? meio : null });
      if (k < 1) this.quadro = requestAnimationFrame(anda);
    };
    this.quadro = requestAnimationFrame(anda);
  }
  marca(p) {
    const rota = this.rotaDe(p);
    cancelAnimationFrame(this.andando);
    this.setState({ voce: p, rota, passos: this.calmo() ? Infinity : 0 });
    // se a loja ficou fora da tela, enquadra os dois pontos
    const { larg: w, alt: h } = this.state, { s, cx, cy } = this.vista();
    const X = -cx * s, Y = -cy * s;
    if (Math.abs(X) > w / 2 - 70 || Y > h / 2 - 20 || Y < 150 - h / 2) {
      const cabe = Math.min((w - 180) / Math.max(1, Math.abs(p.x)), (h - 260) / Math.max(1, Math.abs(p.y)));
      const ns = this.limita(Math.min(s, cabe));
      this.vaiPara({ s: ns, cx: p.x / 2, cy: p.y / 2 - 40 / ns });
    }
    if (this.calmo()) return;
    let t0 = 0;
    const anda = (t) => {
      t0 = t0 || t;
      const n = Math.floor((t - t0) / 45);
      const fim = n > (rota.metros * this.vista().s) / 27 + 2;
      this.setState({ passos: fim ? Infinity : n });
      if (!fim) this.andando = requestAnimationFrame(anda);
    };
    this.andando = requestAnimationFrame(anda);
  }
  prende(el) {
    const dedos = new Map();
    let ini = null, mexeu = false;
    const ponto = (e) => {
      const r = el.getBoundingClientRect(), k = el.offsetWidth / (r.width || 1);
      return [(e.clientX - r.left - r.width / 2) * k, (e.clientY - r.top - r.height / 2) * k];
    };
    const comeca = () => {
      const v = [...dedos.values()], { s, cx, cy } = this.vista();
      const meio = v.length > 1 ? [(v[0][0] + v[1][0]) / 2, (v[0][1] + v[1][1]) / 2] : v[0];
      ini = v.length ? { meio, s, cx, cy, vao: v.length > 1 ? Math.hypot(v[0][0] - v[1][0], v[0][1] - v[1][1]) : 0 } : null;
    };
    const desce = (e) => {
      if (e.button) return;
      cancelAnimationFrame(this.quadro);
      if (!dedos.size) mexeu = false;
      dedos.set(e.pointerId, ponto(e));
      try { el.setPointerCapture(e.pointerId); } catch (_) {}
      comeca();
    };
    const move = (e) => {
      if (!dedos.has(e.pointerId) || !ini) return;
      dedos.set(e.pointerId, ponto(e));
      const v = [...dedos.values()];
      const meio = v.length > 1 ? [(v[0][0] + v[1][0]) / 2, (v[0][1] + v[1][1]) / 2] : v[0];
      if (!mexeu && v.length < 2 && Math.hypot(meio[0] - ini.meio[0], meio[1] - ini.meio[1]) < 6) return;
      mexeu = true;
      el.style.cursor = "grabbing";
      const s = ini.vao ? this.limita((ini.s * Math.hypot(v[0][0] - v[1][0], v[0][1] - v[1][1])) / ini.vao) : ini.s;
      this.setState({ vista: this.dentro({ s, cx: ini.cx + ini.meio[0] / ini.s - meio[0] / s, cy: ini.cy + ini.meio[1] / ini.s - meio[1] / s }) });
    };
    const sobe = (e) => {
      if (!dedos.has(e.pointerId)) return;
      const p = ponto(e);
      dedos.delete(e.pointerId);
      el.style.cursor = "grab";
      if (!mexeu && e.type === "pointerup" && !dedos.size) {
        const { s, cx, cy } = this.vista();
        this.marca({ x: cx + p[0] / s, y: cy + p[1] / s });
      }
      comeca();
    };
    const roda = (e) => {
      if (!e.ctrlKey && !e.metaKey) return; // sem Ctrl, a roda continua rolando a página
      e.preventDefault();
      cancelAnimationFrame(this.quadro);
      const p = ponto(e), { s, cx, cy } = this.vista();
      const n = this.limita(s * Math.exp(-Math.max(-40, Math.min(40, e.deltaY)) * 0.01));
      this.setState({ vista: this.dentro({ s: n, cx: cx + p[0] / s - p[0] / n, cy: cy + p[1] / s - p[1] / n }) });
    };
    const mede = () => {
      const larg = el.offsetWidth, alt = el.offsetHeight;
      if (larg && alt && (larg !== this.state.larg || alt !== this.state.alt)) this.setState({ larg, alt });
    };
    const olho = typeof ResizeObserver === "function" ? new ResizeObserver(mede) : null;
    if (olho) olho.observe(el);
    el.addEventListener("pointerdown", desce);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", sobe);
    el.addEventListener("pointercancel", sobe);
    el.addEventListener("wheel", roda, { passive: false });
  }

  // ---------- mapa: desenho ----------
  // as ruas são desenhadas uma vez só; depois o mapa apenas muda de posição e de zoom
  desenhaRuas() {
    const { faixas, avenida } = this.malha(), p = this.partes;
    [p.ruasPerto, p.ruasMeio, p.ruasFora, p.ruasLonge].forEach((el, i) => el.setAttribute("d", faixas[i]));
    p.avenida.setAttribute("d", avenida);
  }
  desenha() {
    const { larg, voce, rota, passos } = this.state, { s, cx, cy } = this.vista(), m = this.malha(), p = this.partes;
    const X = -cx * s, Y = -cy * s, n = (v) => v.toFixed(1);
    const em = (x, y) => `translate(${n(X + x * s)} ${n(Y + y * s)})`;
    const g = (m.giro * Math.PI) / 180;
    // antes de alguém tocar no mapa, as patinhas já mostram um caminho de exemplo
    if (!this.exemplo) this.exemplo = this.rotaDe({ x: ESQUINAS[85][0], y: ESQUINAS[85][1] });
    const r = rota || this.exemplo;
    if (this.memo?.r !== r || this.memo.s !== s) this.memo = { r, s, lista: this.pegadas(r.pontos, s, rota ? 22 : 10).map((x) => this.desenhaPata(x)) };
    // o nome da avenida fica do lado da loja por onde as patinhas não passam
    const chega = r.pontos[r.pontos.length - 2] || ESQUINAS[LOJA], peloSul = chega[0] < ESQUINAS[LOJA][0];
    const nome = peloSul ? Math.max(128, 150 / s) : -Math.max(122, Math.min(190, larg * 0.2));

    p.mundo.setAttribute("transform", `translate(${n(X)} ${n(Y)}) scale(${s.toFixed(4)})`);
    p.nomeAvenida.setAttribute("transform", `${em(ESQUINAS[LOJA][0] + Math.cos(g) * nome, ESQUINAS[LOJA][1] + Math.sin(g) * nome)} rotate(${n(m.giro)})`);
    p.nomeBairro.setAttribute("transform", larg < 520 ? em(18, 172) : em(62, 160));
    p.loja.setAttribute("transform", `translate(${n(X)} ${n(Y)})`);
    p.pino.style.transform = `translate(${n(X)}px, ${n(Y)}px)`;
    p.patas.setAttribute("d", this.memo.lista.slice(0, passos === Infinity ? undefined : passos).join(""));
    p.recado.style.top = this.baixo() ? "16px" : "auto";
    p.recado.style.bottom = this.baixo() ? "auto" : "clamp(16px, 2vw, 28px)";
    if (!voce) return;

    p.voce.setAttribute("transform", em(voce.x, voce.y));
    p.voce.setAttribute("opacity", 1);
    const metros = r.metros < 1000 ? `${Math.max(10, Math.round(r.metros / 10) * 10)}\u00a0m` : `${(r.metros / 1000).toFixed(1).replace(".", ",")}\u00a0km`;
    const naPorta = r.metros < 25;
    this.escreve(
      naPorta ? "" : "Daí até a loja são uns ",
      naPorta ? "Você já está na porta!" : `${metros}, ${Math.max(1, Math.round(r.metros / 75))}\u00a0min a\u00a0pé.`,
    );
  }
  // só mexe no texto quando ele muda, para o leitor de tela não repetir o recado
  escreve(texto, forte) {
    const [a, b] = this.partes.recado.children;
    if (a.textContent !== texto) a.textContent = texto;
    if (b.textContent !== forte) b.textContent = forte;
  }
}

new Mapa(document.getElementById("mapa"));
