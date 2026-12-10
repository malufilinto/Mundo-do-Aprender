// ESTADO GLOBAL DO APLICATIVO
const estado = {
  topicosSelecionados: new Set(),
  modo: "solo", // "solo" ou "equipes"
  jogadores: [{ nome: "Jogador Solo", pontos: 0, posicaoSapo: 0, cor: "#16a34a" }],
  turnoIndex: 0,
  jogoAtual: null,

  // Estado específico dos jogos
  poolSapo: [],
  indiceSapo: 0,
  poolVF: [],
  indiceVF: 0,
  poolForca: [],
  indiceForca: 0,
  palavraAtualForca: null,
  letrasTentadas: new Set(),
  vidasForca: 6,

  // O que você prefere
  indicePrefere: 0,
  votosA: 0,
  votosB: 0
};

const CORES_EQUIPES = ["#16a34a", "#2563eb", "#ea580c", "#9333ea"];
const EMOJIS_SAPOS = ["🐸", "🔵🐸", "🟠🐸", "🟣🐸"];

// UTILITÁRIOS
function embaralhar(array) {
  const copia = [...array];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function mostrarTela(idTela) {
  document.querySelectorAll(".tela").forEach((t) => t.classList.remove("ativa"));
  document.getElementById(idTela).classList.add("ativa");

  const btnVoltar = document.getElementById("btn-voltar-header");
  if (idTela === "tela-inicio") {
    btnVoltar.classList.add("oculto");
  } else {
    btnVoltar.classList.remove("oculto");
  }
}

// INICIALIZAÇÃO DA TELA INICIAL
function renderizarMaterias() {
  const grid = document.getElementById("grid-materias");
  grid.innerHTML = "";

  // Agrupa por matéria
  const grupos = {};
  BANCO_CONTEUDOS.forEach((item) => {
    if (!grupos[item.materia]) {
      grupos[item.materia] = { icone: item.icone, topicos: [] };
    }
    grupos[item.materia].topicos.push(item);
  });

  Object.entries(grupos).forEach(([nomeMateria, info]) => {
    const card = document.createElement("div");
    card.className = "bloco-materia";
    card.innerHTML = `<h3>${info.icone} ${nomeMateria}</h3>`;

    info.topicos.forEach((topico) => {
      const label = document.createElement("label");
      label.className = "item-topico";
      if (estado.topicosSelecionados.has(topico.id)) {
        label.classList.add("marcado");
      }

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = estado.topicosSelecionados.has(topico.id);

      checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
          estado.topicosSelecionados.add(topico.id);
          label.classList.add("marcado");
        } else {
          estado.topicosSelecionados.delete(topico.id);
          label.classList.remove("marcado");
        }
        atualizarDisponibilidadeJogos();
      });

      const span = document.createElement("span");
      span.textContent = topico.titulo;

      label.appendChild(checkbox);
      label.appendChild(span);
      card.appendChild(label);
    });

    grid.appendChild(card);
  });
}

function atualizarDisponibilidadeJogos() {
  const selecionados = BANCO_CONTEUDOS.filter((t) => estado.topicosSelecionados.has(t.id));
  const statusEl = document.getElementById("status-jogos-disponiveis");
  const cards = document.querySelectorAll(".card-jogo");

  if (selecionados.length === 0) {
    statusEl.textContent = "Selecione pelo menos 1 tema acima para liberar os jogos.";
    cards.forEach((c) => {
      c.disabled = true;
      c.classList.add("bloqueado");
      c.querySelector(".status-tag").textContent = "Selecione um tema";
    });
    return;
  }

  const totalSapo = selecionados.reduce((acc, t) => acc + (t.sapo?.length || 0), 0);
  const totalVF = selecionados.reduce((acc, t) => acc + (t.vf?.length || 0), 0);
  const totalForca = selecionados.reduce((acc, t) => acc + (t.forca?.length || 0), 0);

  const nomesTemas = selecionados.map((t) => t.titulo).join(" + ");
  statusEl.textContent = `Mix ativo (${selecionados.length} tema${selecionados.length > 1 ? "s" : ""}): ${nomesTemas}`;

  const mapa = {
    sapo: totalSapo,
    vf: totalVF,
    forca: totalForca
  };

  cards.forEach((card) => {
    const tipo = card.dataset.jogo;
    const qtd = mapa[tipo] || 0;
    const tag = card.querySelector(".status-tag");

    if (qtd > 0) {
      card.disabled = false;
      card.classList.remove("bloqueado");
      tag.textContent = `Disponível (${qtd} desafios)`;
    } else {
      card.disabled = true;
      card.classList.add("bloqueado");
      tag.textContent = "Indisponível para este tema";
    }
  });
}

// CONFIGURAÇÃO DE MODO SOLO / EQUIPES
function renderizarInputsEquipes() {
  const qtd = parseInt(document.getElementById("qtd-equipes").value, 10);
  const container = document.getElementById("inputs-nomes-equipes");
  container.innerHTML = "";

  const nomesPadrao = ["Equipe Verde", "Equipe Azul", "Equipe Laranja", "Equipe Roxa"];
  for (let i = 0; i < qtd; i++) {
    const input = document.createElement("input");
    input.type = "text";
    input.value = nomesPadrao[i];
    input.placeholder = `Nome da Equipe ${i + 1}`;
    input.dataset.index = i;
    container.appendChild(input);
  }
}

function prepararJogadores() {
  estado.turnoIndex = 0;
  if (estado.modo === "solo") {
    estado.jogadores = [
      { nome: "Jogador Solo", pontos: 0, posicaoSapo: 0, cor: CORES_EQUIPES[0], emoji: "🐸" }
    ];
  } else {
    const inputs = document.querySelectorAll("#inputs-nomes-equipes input");
    estado.jogadores = Array.from(inputs).map((inp, idx) => ({
      nome: inp.value.trim() || `Equipe ${idx + 1}`,
      pontos: 0,
      posicaoSapo: 0,
      cor: CORES_EQUIPES[idx],
      emoji: EMOJIS_SAPOS[idx]
    }));
  }
}

function avancarTurno() {
  estado.turnoIndex = (estado.turnoIndex + 1) % estado.jogadores.length;
}

<script src="js/dados.js"></script>
<script src="js/app.js"></script>

// ==========================================
// JOGO 1: SAPO NA LAGOA
// ==========================================
function iniciarSapo() {
  estado.jogoAtual = "sapo";
  prepararJogadores();

  const selecionados = BANCO_CONTEUDOS.filter((t) => estado.topicosSelecionados.has(t.id));
  let questoes = [];
  selecionados.forEach((t) => {
    t.sapo.forEach((q) => {
      questoes.push({ ...q, etiqueta: `${t.icone} ${t.materia} • ${t.titulo}` });
    });
  });

  estado.poolSapo = embaralhar(questoes);
  estado.indiceSapo = 0;

  document.getElementById("sapo-feedback").classList.add("oculto");
  mostrarTela("tela-sapo");
  renderizarLago();
  carregarRodadaSapo();
}

function renderizarLago(indiceSplash = -1) {
  const trilha = document.getElementById("trilha-lago");
  trilha.innerHTML = "";

  for (let passo = 1; passo <= 10; passo++) {
    const slot = document.createElement("div");
    slot.className = "vitoria-regia-slot";
    slot.innerHTML = `<span class="num-folha">${passo}</span><div class="sapos-no-slot"></div>`;

    const containerSapos = slot.querySelector(".sapos-no-slot");
    estado.jogadores.forEach((jog, idx) => {
      if (jog.posicaoSapo === passo) {
        const sapo = document.createElement("span");
        sapo.className = "sapo-token";
        if (idx === indiceSplash) sapo.classList.add("splash");
        sapo.textContent = jog.emoji;
        sapo.title = jog.nome;
        containerSapos.appendChild(sapo);
      }
    });

    trilha.appendChild(slot);
  }
}

function carregarRodadaSapo() {
  if (estado.indiceSapo >= estado.poolSapo.length) {
    estado.poolSapo = embaralhar(estado.poolSapo);
    estado.indiceSapo = 0;
  }

  const questao = estado.poolSapo[estado.indiceSapo];
  const jogadorAtual = estado.jogadores[estado.turnoIndex];

  document.getElementById("sapo-tag-materia").textContent = questao.etiqueta;
  document.getElementById("sapo-turno-atual").textContent =
    estado.modo === "solo"
      ? `Posição: ${jogadorAtual.posicaoSapo} / 10 vitórias-régias`
      : `Vez de: ${jogadorAtual.emoji} ${jogadorAtual.nome} (${jogadorAtual.posicaoSapo}/10)`;

  document.getElementById("sapo-pergunta").textContent = questao.pergunta;
  document.getElementById("texto-sapo-a").textContent = questao.a;
  document.getElementById("texto-sapo-b").textContent = questao.b;

  document.getElementById("btn-sapo-a").disabled = false;
  document.getElementById("btn-sapo-b").disabled = false;
}

function responderSapo(escolha) {
  const questao = estado.poolSapo[estado.indiceSapo];
  const jogador = estado.jogadores[estado.turnoIndex];
  const feedback = document.getElementById("sapo-feedback");

  document.getElementById("btn-sapo-a").disabled = true;
  document.getElementById("btn-sapo-b").disabled = true;

  feedback.classList.remove("oculto", "acerto", "erro");

  if (escolha === questao.correta) {
    jogador.posicaoSapo += 1;
    jogador.pontos += 10;
    feedback.classList.add("acerto");
    feedback.textContent = `🐸 Boing! ${jogador.nome} acertou e pulou para a vitória-régia ${jogador.posicaoSapo}!`;
    renderizarLago();

    if (jogador.posicaoSapo >= 10) {
      feedback.textContent = `🪰 NHAC! ${jogador.nome} cruzou o lago, subiu na pedra e comeu a mosca!`;
      setTimeout(() => finalizarJogo(jogador.nome), 1600);
      return;
    }
  } else {
    const posAnterior = jogador.posicaoSapo;
    jogador.posicaoSapo = Math.max(0, jogador.posicaoSapo - 1);
    feedback.classList.add("erro");
    feedback.textContent =
      posAnterior > 0
        ? `💦 SPLASH! ${jogador.nome} caiu na água e voltou para a vitória-régia ${jogador.posicaoSapo}!`
        : `💦 SPLASH! ${jogador.nome} caiu na água na largada!`;
    renderizarLago(estado.turnoIndex);
  }

  // Avança sempre para uma NOVA pergunta e próximo turno
  estado.indiceSapo += 1;
  avancarTurno();

  setTimeout(() => {
    feedback.classList.add("oculto");
    carregarRodadaSapo();
  }, 1500);
}

// ==========================================
// JOGO 2: VERDADEIRO OU FALSO
// ==========================================
function iniciarVF() {
  estado.jogoAtual = "vf";
  prepararJogadores();

  const selecionados = BANCO_CONTEUDOS.filter((t) => estado.topicosSelecionados.has(t.id));
  let questoes = [];
  selecionados.forEach((t) => {
    t.vf.forEach((q) => {
      questoes.push({ ...q, etiqueta: `${t.icone} ${t.materia} • ${t.titulo}` });
    });
  });

  estado.poolVF = embaralhar(questoes).slice(0, 16);
  estado.indiceVF = 0;

  document.getElementById("vf-feedback").classList.add("oculto");
  mostrarTela("tela-vf");
  carregarRodadaVF();
}

function renderizarMiniPlacar(containerId) {
  const el = document.getElementById(containerId);
  if (estado.modo === "solo") {
    el.innerHTML = `<span class="chip-placar ativo">Pontuação: ${estado.jogadores[0].pontos} pts</span>`;
    return;
  }
  el.innerHTML = estado.jogadores
    .map(
      (j, idx) =>
        `<span class="chip-placar ${idx === estado.turnoIndex ? "ativo" : ""}">${j.nome}: ${j.pontos} pts</span>`
    )
    .join("");
}

function carregarRodadaVF() {
  if (estado.indiceVF >= estado.poolVF.length) {
    finalizarJogo();
    return;
  }

  const q = estado.poolVF[estado.indiceVF];
  const jogador = estado.jogadores[estado.turnoIndex];

  document.getElementById("vf-tag-materia").textContent = q.etiqueta;
  document.getElementById("vf-turno-atual").textContent = `Vez de: ${jogador.nome}`;
  document.getElementById("vf-contador").textContent = `Questão ${estado.indiceVF + 1} / ${estado.poolVF.length}`;
  document.getElementById("vf-afirmacao").textContent = q.afirmacao;

  renderizarMiniPlacar("vf-placar-equipes");
  document.getElementById("btn-verdadeiro").disabled = false;
  document.getElementById("btn-falso").disabled = false;
}

function responderVF(valor) {
  const q = estado.poolVF[estado.indiceVF];
  const jogador = estado.jogadores[estado.turnoIndex];
  const feedback = document.getElementById("vf-feedback");

  document.getElementById("btn-verdadeiro").disabled = true;
  document.getElementById("btn-falso").disabled = true;
  feedback.classList.remove("oculto", "acerto", "erro");

  if (valor === q.resposta) {
    jogador.pontos += 10;
    feedback.classList.add("acerto");
    feedback.textContent = `✅ Isso mesmo, ${jogador.nome}! +10 pontos!`;
  } else {
    feedback.classList.add("erro");
    feedback.textContent = `❌ Ops! A afirmação era ${q.resposta ? "VERDADEIRA" : "FALSA"}. Seguindo o jogo!`;
  }

  estado.indiceVF += 1;
  avancarTurno();

  setTimeout(() => {
    feedback.classList.add("oculto");
    carregarRodadaVF();
  }, 1400);
}

// ==========================================
// JOGO 3: FORCA SEM DICA
// ==========================================
function iniciarForca() {
  estado.jogoAtual = "forca";
  prepararJogadores();

  const selecionados = BANCO_CONTEUDOS.filter((t) => estado.topicosSelecionados.has(t.id));
  let palavras = [];
  selecionados.forEach((t) => {
    t.forca.forEach((p) => {
      palavras.push({ palavra: p.toUpperCase(), etiqueta: `${t.icone} ${t.materia} • ${t.titulo}` });
    });
  });

  estado.poolForca = embaralhar(palavras).slice(0, 10);
  estado.indiceForca = 0;

  mostrarTela("tela-forca");
  carregarRodadaForca();
}

function carregarRodadaForca() {
  if (estado.indiceForca >= estado.poolForca.length) {
    finalizarJogo();
    return;
  }

  estado.palavraAtualForca = estado.poolForca[estado.indiceForca];
  estado.letrasTentadas = new Set();
  estado.vidasForca = 6;

  const jogador = estado.jogadores[estado.turnoIndex];
  document.getElementById("forca-tag-materia").textContent = estado.palavraAtualForca.etiqueta;
  document.getElementById("forca-turno-atual").textContent = `Vez de: ${jogador.nome}`;
  document.getElementById("forca-contador").textContent = `Palavra ${estado.indiceForca + 1} / ${estado.poolForca.length}`;
  document.getElementById("forca-feedback").classList.add("oculto");

  renderizarMiniPlacar("forca-placar-equipes");
  atualizarVisorForca();
  renderizarTecladoForca();
}

function atualizarVisorForca() {
  const palavra = estado.palavraAtualForca.palavra;
  const exibicao = palavra
    .split("")
    .map((letra) => (estado.letrasTentadas.has(letra) ? letra : "_"))
    .join(" ");

  document.getElementById("forca-palavra-display").textContent = exibicao;
  document.getElementById("forca-vidas").textContent = "❤️".repeat(estado.vidasForca) || "💔";
}

function renderizarTecladoForca() {
  const alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const teclado = document.getElementById("forca-teclado");
  teclado.innerHTML = "";

  alfabeto.forEach((letra) => {
    const btn = document.createElement("button");
    btn.className = "tecla-btn";
    btn.textContent = letra;
    btn.addEventListener("click", () => tentarLetraForca(letra, btn));
    teclado.appendChild(btn);
  });
}

function tentarLetraForca(letra, btn) {
  if (estado.letrasTentadas.has(letra)) return;
  estado.letrasTentadas.add(letra);
  btn.disabled = true;

  const palavra = estado.palavraAtualForca.palavra;
  const jogador = estado.jogadores[estado.turnoIndex];
  const feedback = document.getElementById("forca-feedback");

  if (palavra.includes(letra)) {
    btn.classList.add("certa");
    atualizarVisorForca();

    const venceu = palavra.split("").every((l) => estado.letrasTentadas.has(l));
    if (venceu) {
      jogador.pontos += 15;
      feedback.classList.remove("oculto", "erro");
      feedback.classList.add("acerto");
      feedback.textContent = `🎉 Parabéns, ${jogador.nome}! Palavra completa: ${palavra} (+15 pts)`;
      desativarTecladoForca();
      proximaPalavraForca();
    }
  } else {
    btn.classList.add("errada");
    estado.vidasForca -= 1;
    atualizarVisorForca();

    if (estado.vidasForca <= 0) {
      feedback.classList.remove("oculto", "acerto");
      feedback.classList.add("erro");
      feedback.textContent = `😅 Acabaram as tentativas! A palavra era: ${palavra}`;
      desativarTecladoForca();
      proximaPalavraForca();
    }
  }
}

function desativarTecladoForca() {
  document.querySelectorAll(".tecla-btn").forEach((b) => (b.disabled = true));
}

function proximaPalavraForca() {
  estado.indiceForca += 1;
  avancarTurno();
  setTimeout(() => {
    carregarRodadaForca();
  }, 1700);
}

// ==========================================
// JOGO 4: O QUE VOCÊ PREFERE?
// ==========================================
function iniciarPrefere() {
  estado.poolPrefere = embaralhar(PERGUNTAS_PREFERE);
  estado.indicePrefere = 0;
  mostrarTela("tela-prefere");
  carregarRodadaPrefere();
}

function carregarRodadaPrefere() {
  if (estado.indicePrefere >= estado.poolPrefere.length) {
    estado.indicePrefere = 0;
  }
  const item = estado.poolPrefere[estado.indicePrefere];
  estado.votosA = 0;
  estado.votosB = 0;

  document.getElementById("prefere-contador").textContent = `Pergunta ${estado.indicePrefere + 1} / ${estado.poolPrefere.length}`;
  document.getElementById("prefere-texto-a").textContent = item.a;
  document.getElementById("prefere-texto-b").textContent = item.b;
  document.getElementById("votos-a").textContent = "0";
  document.getElementById("votos-b").textContent = "0";
}

// ==========================================
// TELA FINAL COM MEME
// ==========================================
function finalizarJogo(vencedorDireto = null) {
  const ordenados = [...estado.jogadores].sort((a, b) => b.pontos - a.pontos);
  const titulo = document.getElementById("titulo-final");
  const subtitulo = document.getElementById("subtitulo-final");

  if (vencedorDireto) {
    titulo.textContent = `🏆 ${vencedorDireto} venceu!`;
    subtitulo.textContent = "O sapo cruzou todas as 10 vitórias-régias e garantiu a mosca!";
  } else if (estado.modo === "solo") {
    titulo.textContent = "🎉 Desafio Concluído!";
    subtitulo.textContent = `Você conquistou ${ordenados[0].pontos} pontos!`;
  } else {
    titulo.textContent = `🏆 Vitória de ${ordenados[0].nome}!`;
    subtitulo.textContent = "Confira o placar final das equipes:";
  }

  const memes = ordenados[0].pontos > 0 ? MEMES_RESULTADO.vitoria : MEMES_RESULTADO.bom;
  const memeEscolhido = memes[Math.floor(Math.random() * memes.length)];
  document.getElementById("meme-imagem").src = memeEscolhido.url;
  document.getElementById("meme-legenda").textContent = memeEscolhido.legenda;

  const ranking = document.getElementById("ranking-final");
  ranking.innerHTML = ordenados
    .map(
      (j, idx) => `
      <div class="linha-ranking ${idx === 0 ? "primeiro" : ""}">
        <span>${idx === 0 ? "🥇" : idx === 1 ? "🥈" : "🥉"} ${j.nome}</span>
        <span>${j.pontos} pts</span>
      </div>`
    )
    .join("");

  mostrarTela("tela-final");
}

// EVENTOS DE INTERFACE
document.addEventListener("DOMContentLoaded", () => {
  renderizarMaterias();
  renderizarInputsEquipes();

  document.getElementById("btn-selecionar-tudo").addEventListener("click", () => {
    BANCO_CONTEUDOS.forEach((t) => estado.topicosSelecionados.add(t.id));
    renderizarMaterias();
    atualizarDisponibilidadeJogos();
  });

  document.getElementById("btn-limpar-tudo").addEventListener("click", () => {
    estado.topicosSelecionados.clear();
    renderizarMaterias();
    atualizarDisponibilidadeJogos();
  });

  document.querySelectorAll(".btn-modo").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".btn-modo").forEach((b) => b.classList.remove("ativo"));
      btn.classList.add("ativo");
      estado.modo = btn.dataset.modo;
      document.getElementById("config-equipes").classList.toggle("oculto", estado.modo === "solo");
    });
  });

  document.getElementById("qtd-equipes").addEventListener("change", renderizarInputsEquipes);

  document.querySelectorAll(".card-jogo").forEach((card) => {
    card.addEventListener("click", () => {
      const jogo = card.dataset.jogo;
      if (jogo === "sapo") iniciarSapo();
      if (jogo === "vf") iniciarVF();
      if (jogo === "forca") iniciarForca();
    });
  });

  // Botões Sapo
  document.getElementById("btn-sapo-a").addEventListener("click", () => responderSapo("a"));
  document.getElementById("btn-sapo-b").addEventListener("click", () => responderSapo("b"));

  // Botões V/F
  document.getElementById("btn-verdadeiro").addEventListener("click", () => responderVF(true));
  document.getElementById("btn-falso").addEventListener("click", () => responderVF(false));

  // Botões O que você prefere
  document.getElementById("btn-abrir-prefere").addEventListener("click", iniciarPrefere);
  document.getElementById("btn-votar-a").addEventListener("click", () => {
    estado.votosA += 1;
    document.getElementById("votos-a").textContent = estado.votosA;
  });
  document.getElementById("btn-votar-b").addEventListener("click", () => {
    estado.votosB += 1;
    document.getElementById("votos-b").textContent = estado.votosB;
  });
  document.getElementById("btn-proxima-prefere").addEventListener("click", () => {
    estado.indicePrefere += 1;
    carregarRodadaPrefere();
  });

  // Navegação
  const voltarInicio = () => mostrarTela("tela-inicio");
  document.getElementById("btn-home").addEventListener("click", voltarInicio);
  document.getElementById("btn-voltar-header").addEventListener("click", voltarInicio);
  document.getElementById("btn-escolher-outro").addEventListener("click", voltarInicio);

  document.getElementById("btn-jogar-novamente").addEventListener("click", () => {
    if (estado.jogoAtual === "sapo") iniciarSapo();
    if (estado.jogoAtual === "vf") iniciarVF();
    if (estado.jogoAtual === "forca") iniciarForca();
  });
});
