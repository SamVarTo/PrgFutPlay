import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ProductosPage from './pages/ProductosPage';
import UsuariosPage from './pages/UsuariosPage'; 
import ReservasPage from './pages/ReservasPage'; 

function App() {
  return (
    <Router>
      <div>
        <nav style={{
          display: 'flex',
          gap: '20px',
          padding: '16px 24px',
          background: '#f8f9fa',
          borderBottom: '1px solid #e9ecef',
          marginBottom: '20px'
        }}>
          <Link to="/productos" style={{ textDecoration: 'none', color: '#007bff', fontWeight: 'bold' }}>
            📦 Productos
          </Link>
          <Link to="/usuarios" style={{ textDecoration: 'none', color: '#007bff', fontWeight: 'bold' }}>
            👥 Usuarios
          </Link>
          <Link to="/reservas" style={{ textDecoration: 'none', color: '#007bff', fontWeight: 'bold' }}>
            📅 Reservas
          </Link>
        </nav>

        {/* Definición de Rutas */}
        <Routes>
          <Route path="/" element={<ProductosPage />} />
          <Route path="/productos" element={<ProductosPage />} />
          <Route path="/usuarios" element={<UsuariosPage />} />
          <Route path="/reservas" element={<ReservasPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;