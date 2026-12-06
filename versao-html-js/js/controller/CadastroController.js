// Controller da tela de cadastro de reserva
(function () {
  const form = document.getElementById('form-reserva');
  const selectVaga = document.getElementById('vaga');

  function carregarVagasLivres() {
    ReservaView.preencherSelectVagas(selectVaga, ReservaModel.listarDisponiveis());
  }

  function salvar(evento) {
    evento.preventDefault();

    const reserva = ReservaView.lerFormulario(form);

    if (ReservaModel.buscarPorVaga(reserva.vaga) !== null) {
      alert('Esta vaga ja esta ocupada. Escolha outra.');
      carregarVagasLivres();
      return;
    }

    const salva = ReservaModel.salvar(reserva);
    console.log('Reserva cadastrada:', salva);
    alert('Cadastro realizado com sucesso!');

    form.reset();
    carregarVagasLivres();
  }

  form.addEventListener('submit', salvar);
  form.addEventListener('reset', function () {
    setTimeout(carregarVagasLivres, 0);
  });

  carregarVagasLivres();
})();
