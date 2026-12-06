import { useState } from 'react';
import ReservaForm from '../components/ReservaForm';
import Popup from '../components/Popup';
import { useReservas } from '../viewmodels/ReservaContext';

export default function CadastroPage() {
  const { disponiveis, salvarReserva } = useReservas();
  const [popup, setPopup] = useState(null);

  function salvar(dados) {
    try {
      const reserva = salvarReserva(dados);
      console.log('Reserva cadastrada:', reserva);
      setPopup({ titulo: 'Sucesso', mensagem: 'Cadastro realizado com sucesso!' });
      return true;
    } catch (erro) {
      setPopup({ titulo: 'Atencao', mensagem: erro.message });
      return false;
    }
  }

  return (
    <section className="card">
      <h2>Cadastro de reserva de vaga</h2>
      <ReservaForm vagasLivres={disponiveis} aoSalvar={salvar} />
      {popup && <Popup {...popup} aoFechar={() => setPopup(null)} />}
    </section>
  );
}
