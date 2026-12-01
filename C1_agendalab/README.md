# AgendaLab: Atividade C1

**Turma:** 3G  
**Data:** 01/12/2026  
**Grupo:** 2

## Integrantes e contribuições

A divisão abaixo é sugestão e deve ser ajustada para refletir a participação real do grupo.

- Felipe Gustavo Bordignon: CSS base e layout para celular.
- Matheus Augusto Filippi Polinski: adaptação para tablet e computador.
- Pietro Verzeletti Martiori: cadastro de reservas e renderização no DOM.
- Rômulo Cauã Fontana Perin: persistência, exclusão e organização da entrega.

## Como executar

Abra a pasta `C1_agendalab` com o VS Code e inicie o Live Server. Também é possível abrir `index.html` em um navegador moderno; para salvar reservas, use um servidor local.

## Uso de inteligência artificial

Foi utilizado ChatGPT/Codex como apoio para interpretar o enunciado e elaborar a estrutura HTML, os estilos mobile-first, a lógica de reservas e os relatórios visuais.

## Observações

- Os blocos e as capacidades dos laboratórios são valores ilustrativos; substituir por dados reais se estiverem disponíveis.
- `prints/etapa*.png` são relatórios visuais ilustrativos, identificados como tal, e não capturas de tela do navegador.
- As reservas ficam no `localStorage` do navegador usado para abrir a página.

## Base para a próxima implementação

- A interface usa os IDs `form-reserva`, `lista-reservas` e `mensagem` como pontos de integração.
- O modelo de reserva é `{ id, nome, email, laboratorio, data, horario, observacoes }`.
- A chave local atual é `agendalab_reservas`; leitura e gravação ficam centralizadas em `carregar()` e `salvar()` em `js/app.js`.
- A próxima etapa pode substituir essa camada de armazenamento mantendo o modelo e a função `renderizar()`.
- Não há dependências externas nem backend nesta base.
