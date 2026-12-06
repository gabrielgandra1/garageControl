import VagaCard from './VagaCard';

export default function GradeVagas({ vagas, mensagemVazia }) {
  if (vagas.length === 0) {
    return <p className="vazio">{mensagemVazia}</p>;
  }
  return (
    <div className="grade-vagas">
      {vagas.map((v) => <VagaCard key={v.numero} vaga={v} />)}
    </div>
  );
}
