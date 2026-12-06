import { NavLink } from 'react-router-dom';

const LINKS = [
  { para: '/', texto: 'Cadastro de Reserva' },
  { para: '/vagas', texto: 'Vagas Cadastradas' },
  { para: '/disponiveis', texto: 'Vagas Disponiveis' },
];

export default function Header() {
  return (
    <header>
      <h1>Controle de Estacionamento</h1>
      <nav>
        {LINKS.map((link) => (
          <NavLink key={link.para} to={link.para} end className={({ isActive }) => (isActive ? 'ativo' : '')}>
            {link.texto}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
