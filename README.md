# Controle de Estacionamento (React)

Aplicacao front-end para controle de reserva de vagas de um condominio, desenvolvida com **React** (Vite) e **React Router**.

## Telas e rotas

| Rota | Tela |
|---|---|
| `/` | Cadastro de reserva de vaga |
| `/vagas` | Listagem das vagas cadastradas (com remocao) |
| `/disponiveis` | Vagas disponiveis e mapa geral do estacionamento |

## Estrutura (padrao MVVM)

```
src/
  models/ReservaModel.js          Model: dados, regras e persistencia (localStorage)
  viewmodels/ReservaContext.jsx   ViewModel: estado global (useState/Context) e acoes
  pages/                          Views de cada rota
    CadastroPage.jsx
    VagasPage.jsx
    DisponiveisPage.jsx
  components/                     Componentes reutilizaveis
    Header.jsx  Campo.jsx  ReservaForm.jsx  ReservaTable.jsx
    Popup.jsx   Resumo.jsx  GradeVagas.jsx   VagaCard.jsx
  styles/global.css
  App.jsx                         Definicao das rotas
  main.jsx                        Ponto de entrada (Router + Provider)
```

- **Model**: `listar()`, `salvar()`, `remover()` e `montarVagas()`. Na primeira execucao carrega 5 reservas ficticias (nao ha back-end). O estacionamento tem 20 vagas.
- **ViewModel**: `ReservaProvider` mantem as reservas no estado e expoe `reservas`, `vagas`, `disponiveis`, `salvarReserva` e `removerReserva` pelo hook `useReservas()`.
- **View**: paginas e componentes apenas exibem os dados e chamam as acoes do ViewModel.

## Como executar

```bash
npm install
npm run dev
```

Abrir o endereco exibido no terminal (por padrao `http://localhost:5173`).

## Comportamento do cadastro

Ao clicar em **Salvar**, os dados do formulario sao exibidos no `console.log` e um pop-up informa que o cadastro foi realizado com sucesso. O select de vagas mostra somente as vagas livres.

## Versao anterior

A versao feita apenas com HTML, CSS e JavaScript puro (desafio anterior) esta na pasta `versao-html-js/`.
