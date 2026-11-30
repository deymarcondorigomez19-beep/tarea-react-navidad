import { Routes, Route } from 'react-router-dom';
import { Button } from 'reactstrap';
import './Maqueta.css';
import Menu from './Menu';
import Inicio from './pages/Inicio';
import CarruselPage from './pages/CarruselPage';
import GaleriaPage from './pages/GaleriaPage';
import EstadosPage from './pages/EstadosPage';
import LibrePage from './pages/LibrePage';

function App() {
  return (
    <div className="padre">
      {/* Sección de títulos */}
      <header className="titulo bg-danger text-white p-3 rounded text-center shadow-sm">
        <h1 className="fw-bold mb-1">Portal Navideño React</h1>
        <p className="mb-0">Espíritu festivo, componentes y rutas</p>
      </header>

      {/* Sección del menú */}
      <nav className="menu">
        <Menu />
      </nav>

      {/* Sección de Contenido */}
      <main className="contenido bg-light p-3 rounded border shadow-sm">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/carrusel" element={<CarruselPage />} />
          <Route path="/galeria" element={<GaleriaPage />} />
          <Route path="/estados" element={<EstadosPage />} />
          <Route path="/libre" element={<LibrePage />} />
        </Routes>
      </main>

      {/* Sección de redes sociales */}
      <aside className="redes bg-white p-3 rounded border shadow-sm">
        <h4 className="text-success fw-bold border-bottom pb-2 mb-3">
          Redes Sociales
        </h4>
        <p className="small text-muted">
          Síguenos y comparte mensajes navideños:
        </p>
        <div className="d-grid gap-2">
          <Button
            tag="a"
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            color="primary"
            outline
            size="sm"
          >
            Facebook
          </Button>
          <Button
            tag="a"
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            color="danger"
            outline
            size="sm"
          >
            Instagram
          </Button>
          <Button
            tag="a"
            href="https://youtube.com"
            target="_blank"
            rel="noreferrer"
            color="dark"
            outline
            size="sm"
          >
            YouTube
          </Button>
        </div>
      </aside>

      {/* Sección de Footer con nombre completo */}
      <footer className="pie bg-dark text-white p-3 rounded text-center">
        <p className="mb-0">
          <strong>Deymar Condori Gomez</strong> — Tarea React Navideña
        </p>
      </footer>
    </div>
  );
}

export default App;