// Controller da tela de vagas disponiveis
(function () {
  const vagas = ReservaModel.listarVagas();
  ReservaView.renderizarResumo(document.getElementById('resumo'), vagas);
  ReservaView.renderizarGrade(document.getElementById('grade-livres'), ReservaModel.listarDisponiveis());
  ReservaView.renderizarGrade(document.getElementById('grade-todas'), vagas);
})();
