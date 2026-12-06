export default function Resumo({ total, ocupadas }) {
  const itens = [
    { valor: total, texto: 'Total de vagas' },
    { valor: ocupadas, texto: 'Ocupadas' },
    { valor: total - ocupadas, texto: 'Disponiveis' },
  ];
  return (
    <div className="resumo">
      {itens.map((i) => (
        <div key={i.texto}>
          <span>{i.valor}</span>
          <small>{i.texto}</small>
        </div>
      ))}
    </div>
  );
}
