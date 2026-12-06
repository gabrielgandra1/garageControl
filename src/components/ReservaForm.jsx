import { useState } from 'react';
import Campo from './Campo';

const VAZIO = { placa: '', proprietario: '', apartamento: '', bloco: '', modelo: '', cor: '', vaga: '' };

export default function ReservaForm({ vagasLivres, aoSalvar }) {
  const [form, setForm] = useState(VAZIO);

  function alterar(evento) {
    const { name, value } = evento.target;
    setForm((atual) => ({ ...atual, [name]: value }));
  }

  function enviar(evento) {
    evento.preventDefault();
    const reserva = {
      placa: form.placa.trim().toUpperCase(),
      proprietario: form.proprietario.trim(),
      apartamento: form.apartamento.trim(),
      bloco: form.bloco.trim().toUpperCase(),
      modelo: form.modelo.trim(),
      cor: form.cor.trim(),
      vaga: Number(form.vaga),
    };
    if (aoSalvar(reserva)) {
      setForm(VAZIO);
    }
  }

  return (
    <form onSubmit={enviar} onReset={() => setForm(VAZIO)}>
      <div className="form-grid">
        <Campo id="placa" label="Placa do veiculo" maxLength={8} placeholder="ABC1D23" value={form.placa} onChange={alterar} />
        <Campo id="proprietario" label="Nome do proprietario" value={form.proprietario} onChange={alterar} />
        <Campo id="apartamento" label="Numero do apartamento" value={form.apartamento} onChange={alterar} />
        <Campo id="bloco" label="Bloco do apartamento" maxLength={3} value={form.bloco} onChange={alterar} />
        <Campo id="modelo" label="Modelo do veiculo" value={form.modelo} onChange={alterar} />
        <Campo id="cor" label="Cor do veiculo" value={form.cor} onChange={alterar} />
        <Campo id="vaga" label="Numero da vaga">
          <select id="vaga" name="vaga" required value={form.vaga} onChange={alterar}>
            <option value="">Selecione a vaga</option>
            {vagasLivres.map((v) => (
              <option key={v.numero} value={v.numero}>
                Vaga {v.numero}
              </option>
            ))}
          </select>
        </Campo>
      </div>

      <div className="acoes">
        <button type="submit" className="btn-salvar">Salvar</button>
        <button type="reset" className="btn-limpar">Limpar</button>
      </div>
    </form>
  );
}
