const STORAGE_KEY = "agendalab_reservas";
const horariosValidos = [7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 18, 19, 20, 21];
const form = document.querySelector("#form-reserva");
const lista = document.querySelector("#lista-reservas");
const mensagem = document.querySelector("#mensagem");

function validarHorario(hora) {
  return horariosValidos.includes(hora);
}

function carregar() {
  try {
    const dados = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(dados) ? dados : [];
  } catch {
    return [];
  }
}

let reservas = carregar();

function salvar() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reservas));
    return true;
  } catch {
    mensagem.textContent = "Não foi possível salvar neste navegador.";
    return false;
  }
}

function formatarData(data) {
  if (!data) return "Data não informada";
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}

function renderizar() {
  lista.replaceChildren();

  if (reservas.length === 0) {
    const vazio = document.createElement("li");
    vazio.className = "estado-vazio";
    vazio.textContent = "Nenhuma reserva por enquanto. Escolha um horário para começar.";
    lista.append(vazio);
    return;
  }

  const ordenadas = [...reservas].sort((a, b) =>
    `${a.data}${a.horario}`.localeCompare(`${b.data}${b.horario}`)
  );

  for (const reserva of ordenadas) {
    const item = document.createElement("li");
    item.className = "reserva-item";
    item.dataset.id = String(reserva.id);

    const detalhes = document.createElement("div");
    const titulo = document.createElement("h3");
    titulo.textContent = `${reserva.laboratorio} · ${reserva.nome}`;
    const quando = document.createElement("p");
    quando.textContent = `${formatarData(reserva.data)} às ${reserva.horario}`;
    detalhes.append(titulo, quando);

    if (reserva.observacoes) {
      const observacao = document.createElement("p");
      observacao.textContent = reserva.observacoes;
      detalhes.append(observacao);
    }

    const excluir = document.createElement("button");
    excluir.className = "botao-excluir";
    excluir.type = "button";
    excluir.dataset.excluirId = String(reserva.id);
    excluir.textContent = "Excluir";
    excluir.setAttribute("aria-label", `Excluir reserva de ${reserva.nome} no ${reserva.laboratorio}`);

    item.append(detalhes, excluir);
    lista.append(item);
  }
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  mensagem.textContent = "";

  const dados = new FormData(form);
  const nome = String(dados.get("nome") || "").trim();
  const horarioTexto = String(dados.get("horario") || "");
  const horario = Number.parseInt(horarioTexto, 10);

  if (!validarHorario(horario)) {
    mensagem.textContent = "Escolha um horário válido para iniciar a reserva.";
    document.querySelector("#horario").focus();
    return;
  }

  const reserva = {
    id: Date.now(),
    nome,
    email: String(dados.get("email") || "").trim(),
    laboratorio: String(dados.get("laboratorio") || ""),
    data: String(dados.get("data") || ""),
    horario: horarioTexto,
    observacoes: String(dados.get("observacoes") || "").trim()
  };

  reservas.push(reserva);
  const persistida = salvar();
  renderizar();
  form.reset();
  mensagem.textContent = persistida
    ? `Reserva de ${reserva.nome} adicionada.`
    : `Reserva de ${reserva.nome} adicionada nesta página, mas não foi salva no navegador.`;
});

lista.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-excluir-id]");
  if (!botao) return;

  const id = Number(botao.dataset.excluirId);
  const reserva = reservas.find((item) => item.id === id);
  reservas = reservas.filter((item) => item.id !== id);
  const persistida = salvar();
  renderizar();
  mensagem.textContent = !persistida
    ? "A reserva saiu desta página, mas não foi possível atualizar o armazenamento do navegador."
    : reserva
      ? `Reserva de ${reserva.nome} excluída.`
      : "Reserva excluída.";
});

renderizar();
