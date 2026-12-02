## Tabela: reserva

| Campo | Tipo | Tamanho | Obrigatório | Chave | Descrição |
|---|---|---|---|---|---|
| id_reserva | INT | — | Sim | PK | Identificador numérico único da reserva. |
| matricula | VARCHAR | 20 | Sim | FK | Estudante responsável. Referencia estudante.matricula. |
| codigo_lab | INT | — | Sim | FK | Laboratório reservado. Referencia laboratorio.codigo_lab. |
| data | DATE | — | Sim | — | Dia em que o laboratório será utilizado. |
| hora_inicio | TIME | — | Sim | — | Horário de início da utilização. |
| situacao | VARCHAR | 10 | Sim | — | Valores permitidos: confirmada ou cancelada. |

## Tabela: equipamento

| Campo | Tipo | Tamanho | Obrigatório | Chave | Descrição |
|---|---|---|---|---|---|
| patrimonio | VARCHAR | 30 | Sim | PK | Número de patrimônio único do equipamento. |
| codigo_lab | INT | — | Sim | FK | Laboratório ao qual pertence. Referencia laboratorio.codigo_lab. |
| descricao | VARCHAR | 160 | Sim | — | Descrição que permite reconhecer o equipamento. |
| situacao | VARCHAR | 20 | Sim | — | Valores permitidos: em uso, em manutenção ou baixado. |
