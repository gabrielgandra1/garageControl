export default function Popup({ titulo, mensagem, aoFechar }) {
  return (
    <div className="popup-fundo" onClick={aoFechar}>
      <div className="popup" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <h3>{titulo}</h3>
        <p>{mensagem}</p>
        <button type="button" className="btn-salvar" onClick={aoFechar} autoFocus>
          OK
        </button>
      </div>
    </div>
  );
}
