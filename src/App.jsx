import { Navigate, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import CadastroPage from './pages/CadastroPage';
import VagasPage from './pages/VagasPage';
import DisponiveisPage from './pages/DisponiveisPage';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<CadastroPage />} />
          <Route path="/vagas" element={<VagasPage />} />
          <Route path="/disponiveis" element={<DisponiveisPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}
