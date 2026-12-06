export default function VagaCard({ vaga }) {
  return (
    <div className={`vaga ${vaga.ocupada ? 'ocupada' : 'livre'}`}>
      Vaga {vaga.numero}
      <small>{vaga.ocupada ? vaga.reserva.placa : 'Livre'}</small>
    </div>
  );
}
