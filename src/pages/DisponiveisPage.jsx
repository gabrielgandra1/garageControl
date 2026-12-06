import GradeVagas from '../components/GradeVagas';
import Resumo from '../components/Resumo';
import { useReservas } from '../viewmodels/ReservaContext';

export default function DisponiveisPage() {
  const { vagas, disponiveis } = useReservas();

  return (
    <>
      <Resumo total={vagas.length} ocupadas={vagas.length - disponiveis.length} />

      <section className="card">
        <h2>Vagas disponiveis</h2>
        <GradeVagas vagas={disponiveis} mensagemVazia="Nenhuma vaga disponivel." />
      </section>

      <section className="card espaco-topo">
        <h2>Mapa geral do estacionamento</h2>
        <GradeVagas vagas={vagas} mensagemVazia="Nenhuma vaga." />
      </section>
    </>
  );
}
