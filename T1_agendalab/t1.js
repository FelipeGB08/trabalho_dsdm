// AgendaLab - Atividade T1
// Turma 3G | Grupo 2
// Lógica de programação em JavaScript (sem bibliotecas externas)

// DADOS

// Horários em que uma reserva pode começar.
// Manhã: 7h às 11h. Tarde/noite: 13h às 21h.
// 12h e 22h não são horários de início.
const horariosValidos = [7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 18, 19, 20, 21];

// Reservas de exemplo. Há três datas, três laboratórios
// e quatro reservas de LAB1 no dia 2026-12-01.
const reservas = [
  { nome: "Ana Souza", laboratorio: "LAB1", data: "2026-12-01", hora: 8 },
  { nome: "Bruno Lima", laboratorio: "LAB1", data: "2026-12-01", hora: 9 },
  { nome: "Carla Dias", laboratorio: "LAB1", data: "2026-12-01", hora: 10 },
  { nome: "Diego Alves", laboratorio: "LAB1", data: "2026-12-01", hora: 14 },
  { nome: "Elena Costa", laboratorio: "LAB2", data: "2026-12-01", hora: 8 },
  { nome: "Felipe Rocha", laboratorio: "LAB2", data: "2026-12-01", hora: 13 },
  { nome: "Gabriela Nunes", laboratorio: "LAB3", data: "2026-12-01", hora: 8 },
  { nome: "Henrique Melo", laboratorio: "LAB1", data: "2026-12-02", hora: 7 },
  { nome: "Isabela Pinto", laboratorio: "LAB2", data: "2026-12-02", hora: 15 },
  { nome: "João Pedro", laboratorio: "LAB2", data: "2026-12-02", hora: 16 },
  { nome: "Karina Vieira", laboratorio: "LAB3", data: "2026-12-02", hora: 19 },
  { nome: "Lucas Ferreira", laboratorio: "LAB2", data: "2026-12-03", hora: 21 },
  { nome: "Marina Teixeira", laboratorio: "LAB3", data: "2026-12-03", hora: 13 },
  { nome: "Nicolas Barbosa", laboratorio: "LAB3", data: "2026-12-03", hora: 17 }
];

// FUNÇÕES

// Informa se a hora pode ser o início de uma reserva.
function validarHorario(hora) {
  return horariosValidos.indexOf(hora) !== -1;
}

// Conta as reservas de uma data, em todos os laboratórios.
// Se não houver nenhuma, devolve 0.
function contarReservas(lista, data) {
  let total = 0;

  for (let i = 0; i < lista.length; i++) {
    if (lista[i].data === data) {
      total = total + 1;
    }
  }

  return total;
}

// Devolve os horários ainda livres de um laboratório em uma data.
// A lista sai em ordem crescente. Sem reservas, devolve todos os horários válidos.
function horariosLivres(lista, laboratorio, data) {
  const ocupados = [];

  for (let i = 0; i < lista.length; i++) {
    const reserva = lista[i];

    if (reserva.laboratorio === laboratorio && reserva.data === data) {
      ocupados.push(reserva.hora);
    }
  }

  const livres = [];

  for (let i = 0; i < horariosValidos.length; i++) {
    const hora = horariosValidos[i];

    if (ocupados.indexOf(hora) === -1) {
      livres.push(hora);
    }
  }

  return livres;
}

// Mostra uma linha para cada data, sem repetir.
// No empate de horário mais procurado, escolhe a menor hora.
function resumo(lista) {
  const datas = [];

  for (let i = 0; i < lista.length; i++) {
    const data = lista[i].data;

    if (datas.indexOf(data) === -1) {
      datas.push(data);
    }
  }

  datas.sort();

  for (let i = 0; i < datas.length; i++) {
    const data = datas[i];
    const quantidade = contarReservas(lista, data);
    const contagemPorHora = {};

    for (let j = 0; j < lista.length; j++) {
      if (lista[j].data === data) {
        const hora = lista[j].hora;

        if (contagemPorHora[hora] === undefined) {
          contagemPorHora[hora] = 0;
        }

        contagemPorHora[hora] = contagemPorHora[hora] + 1;
      }
    }

    let horaMaisProcurada = null;
    let maiorQuantidade = -1;

    for (const chave in contagemPorHora) {
      const hora = Number(chave);
      const vezes = contagemPorHora[chave];
      const apareceuMais = vezes > maiorQuantidade;
      const empateNaMenorHora = vezes === maiorQuantidade && hora < horaMaisProcurada;

      if (apareceuMais || empateNaMenorHora) {
        maiorQuantidade = vezes;
        horaMaisProcurada = hora;
      }
    }

    console.log(
      "Data: " + data + " | Reservas: " + quantidade + " | Horário mais procurado: " + horaMaisProcurada + "h."
    );
  }
}

// TESTES

console.log("=== TESTES: validarHorario ===");
console.log("Limites exigidos: 6, 7, 11, 12, 13, 21 e 22.");
console.log("6  -> esperado false (antes da abertura)     | obtido:", validarHorario(6));
console.log("7  -> esperado true  (primeiro horário)      | obtido:", validarHorario(7));
console.log("11 -> esperado true  (último da manhã)       | obtido:", validarHorario(11));
console.log("12 -> esperado false (não inicia reserva)    | obtido:", validarHorario(12));
console.log("13 -> esperado true  (primeiro da tarde)     | obtido:", validarHorario(13));
console.log("21 -> esperado true  (último horário válido) | obtido:", validarHorario(21));
console.log("22 -> esperado false (laboratório fecha)     | obtido:", validarHorario(22));

console.log("");
console.log("=== TESTES: contarReservas ===");
console.log("Data 2026-12-01 possui reservas. Esperado: 7 | obtido:", contarReservas(reservas, "2026-12-01"));
console.log("Data 2026-12-04 não possui reservas. Esperado: 0 | obtido:", contarReservas(reservas, "2026-12-04"));

console.log("");
console.log("=== TESTES: horariosLivres ===");
console.log("LAB1 em 2026-12-01 tem reservas às 8h, 9h, 10h e 14h.");
console.log("Esperado: 7, 11, 13, 15, 16, 17, 18, 19, 20, 21");
console.log("Obtido:  ", horariosLivres(reservas, "LAB1", "2026-12-01").join(", "));
console.log("LAB1 em 2026-12-03 não tem reservas. Esperado: todos os horários válidos.");
console.log("Obtido:  ", horariosLivres(reservas, "LAB1", "2026-12-03").join(", "));

console.log("");
console.log("=== TESTES: resumo ===");
console.log("Lista principal. Datas em ordem crescente.");
console.log("2026-12-01: 7 reservas, horário mais procurado 8h.");
console.log("2026-12-02: 4 reservas, empate entre as horas, menor hora 7h.");
console.log("2026-12-03: 3 reservas, empate entre as horas, menor hora 13h.");
resumo(reservas);

console.log("");
console.log("Lista de empate: 8h e 15h aparecem 2 vezes. Esperado: 8h.");

const reservasComEmpate = [
  { nome: "Otavio Reis", laboratorio: "LAB1", data: "2026-12-10", hora: 15 },
  { nome: "Paula Mendes", laboratorio: "LAB2", data: "2026-12-10", hora: 8 },
  { nome: "Rafael Cunha", laboratorio: "LAB1", data: "2026-12-10", hora: 15 },
  { nome: "Sara Oliveira", laboratorio: "LAB3", data: "2026-12-10", hora: 8 }
];

resumo(reservasComEmpate);
