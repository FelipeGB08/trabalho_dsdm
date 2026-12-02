# AgendaLab: Atividade T3

**Turma:** 3G  
**Grupo:** 2  
**Data:** 02/12/2026

## Integrantes e divisão das atividades

- Felipe Gustavo Bordignon — T2 e C1.
- Matheus Augusto Filippi Polinski — T1.
- Pietro Verzeletti Martiori — T3.
- Rômulo Cauã Fontana Perin



## Como executar

Abra `t3_conceitual.png` para acompanhar as regras de negócio. Depois abra `t3_logico.png` para identificar as tabelas e suas chaves. O arquivo `t3_dicionario.md` detalha os campos de reserva e equipamento.

## Uso de inteligência artificial

O grupo utilizou o ChatGPT/Codex para elaborar os modelos, gerar as imagens, documentar os campos e organizar a entrega.

## Observações

As quatro entidades são **Estudante**, **Reserva**, **Laboratório** e **Equipamento**.

| Relacionamento | Regra nos dois sentidos |
|---|---|
| Estudante faz Reserva (1:N) | Um estudante pode fazer várias reservas. Cada reserva tem um único estudante. |
| Reserva ocupa Laboratório (N:1) | Cada reserva ocupa um único laboratório. O mesmo laboratório pode receber várias reservas. |
| Laboratório possui Equipamento (1:N) | Um laboratório possui vários equipamentos. Cada equipamento pertence a um único laboratório. |

Matrícula, código do laboratório e número de patrimônio identificam as respectivas entidades. Para a reserva foi criado o identificador numérico `id_reserva`. Matrícula e patrimônio são textos para preservar zeros à esquerda. A capacidade registra o número de computadores do laboratório.
