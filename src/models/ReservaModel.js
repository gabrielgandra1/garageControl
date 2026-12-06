// Model - dados e persistencia das reservas (localStorage).
// Nao conhece React: apenas le, grava e aplica regras de dados.

const CHAVE = 'garageControl.reservas';
export const TOTAL_VAGAS = 20;

// Dados ficticios usados na primeira execucao (nao ha back-end)
const DADOS_INICIAIS = [
  { id: 1, placa: 'ABC1D23', proprietario: 'Ana Souza', apartamento: '101', bloco: 'A', modelo: 'Fiat Argo', cor: 'Branco', vaga: 1 },
  { id: 2, placa: 'EFG4H56', proprietario: 'Bruno Lima', apartamento: '202', bloco: 'A', modelo: 'Honda Civic', cor: 'Preto', vaga: 2 },
  { id: 3, placa: 'HIJ7K89', proprietario: 'Carla Dias', apartamento: '305', bloco: 'B', modelo: 'VW Gol', cor: 'Prata', vaga: 5 },
  { id: 4, placa: 'LMN0P12', proprietario: 'Diego Alves', apartamento: '12', bloco: 'C', modelo: 'Toyota Corolla', cor: 'Cinza', vaga: 8 },
  { id: 5, placa: 'QRS3T45', proprietario: 'Elisa Rocha', apartamento: '408', bloco: 'B', modelo: 'Hyundai HB20', cor: 'Vermelho', vaga: 11 },
];

function gravar(lista) {
  localStorage.setItem(CHAVE, JSON.stringify(lista));
}

// Lista todas as reservas cadastradas
export function listar() {
  const bruto = localStorage.getItem(CHAVE);
  if (bruto === null) {
    gravar(DADOS_INICIAIS);
    return [...DADOS_INICIAIS];
  }
  return JSON.parse(bruto);
}

// Salva uma nova reserva e devolve a lista atualizada e o registro criado
export function salvar(reserva) {
  const lista = listar();
  if (lista.some((r) => r.vaga === reserva.vaga)) {
    throw new Error(`A vaga ${reserva.vaga} ja esta ocupada.`);
  }
  const id = lista.reduce((maior, r) => Math.max(maior, r.id), 0) + 1;
  const nova = { ...reserva, id };
  const atualizada = [...lista, nova];
  gravar(atualizada);
  return { lista: atualizada, reserva: nova };
}

// Remove a reserva pelo id e devolve a lista atualizada
export function remover(id) {
  const atualizada = listar().filter((r) => r.id !== id);
  gravar(atualizada);
  return atualizada;
}

// Monta a situacao de todas as vagas a partir das reservas
export function montarVagas(reservas) {
  return Array.from({ length: TOTAL_VAGAS }, (_, i) => {
    const numero = i + 1;
    const reserva = reservas.find((r) => r.vaga === numero) ?? null;
    return { numero, ocupada: reserva !== null, reserva };
  });
}
