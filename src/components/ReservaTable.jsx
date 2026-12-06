const COLUNAS = ['Vaga', 'Placa', 'Proprietario', 'Apto', 'Bloco', 'Modelo', 'Cor', 'Acao'];

export default function ReservaTable({ reservas, aoRemover }) {
  return (
    <table>
      <thead>
        <tr>
          {COLUNAS.map((c) => <th key={c}>{c}</th>)}
        </tr>
      </thead>
      <tbody>
        {reservas.length === 0 ? (
          <tr>
            <td colSpan={COLUNAS.length} className="vazio">Nenhuma vaga cadastrada.</td>
          </tr>
        ) : (
          reservas.map((r) => (
            <tr key={r.id}>
              <td>{r.vaga}</td>
              <td>{r.placa}</td>
              <td>{r.proprietario}</td>
              <td>{r.apartamento}</td>
              <td>{r.bloco}</td>
              <td>{r.modelo}</td>
              <td>{r.cor}</td>
              <td>
                <button type="button" className="btn-remover" onClick={() => aoRemover(r)}>Remover</button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
