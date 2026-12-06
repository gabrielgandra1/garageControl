// ViewModel - guarda o estado das reservas e expoe as acoes para as telas.
import { createContext, useContext, useMemo, useState } from 'react';
import * as ReservaModel from '../models/ReservaModel';

const ReservaContext = createContext(null);

export function ReservaProvider({ children }) {
  const [reservas, setReservas] = useState(() => ReservaModel.listar());

  const vagas = useMemo(() => ReservaModel.montarVagas(reservas), [reservas]);
  const disponiveis = useMemo(() => vagas.filter((v) => !v.ocupada), [vagas]);

  function salvarReserva(dados) {
    const { lista, reserva } = ReservaModel.salvar(dados);
    setReservas(lista);
    return reserva;
  }

  function removerReserva(id) {
    setReservas(ReservaModel.remover(id));
  }

  const valor = { reservas, vagas, disponiveis, salvarReserva, removerReserva };
  return <ReservaContext.Provider value={valor}>{children}</ReservaContext.Provider>;
}

export function useReservas() {
  const contexto = useContext(ReservaContext);
  if (contexto === null) {
    throw new Error('useReservas deve ser usado dentro de ReservaProvider');
  }
  return contexto;
}
