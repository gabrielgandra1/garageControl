import ReservaTable from '../components/ReservaTable';
import { useReservas } from '../viewmodels/ReservaContext';

export default function VagasPage() {
  const { reservas, removerReserva } = useReservas();
  const ordenadas = [...reservas].sort((a, b) => a.vaga - b.vaga);

  function remover(reserva) {
    if (!window.confirm(`Remover a reserva da vaga ${reserva.vaga} (${reserva.placa})?`)) {
      return;
    }
    removerReserva(reserva.id);
    console.log('Reserva removida:', reserva);
  }

  return (
    <section className="card">
      <h2>Vagas cadastradas</h2>
      <ReservaTable reservas={ordenadas} aoRemover={remover} />
    </section>
  );
}
