import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Catalogo from './pages/Catalogo';
import BookDetail from './pages/BookDetail';
import './App.css'; // Asegúrate de tener este archivo para el diseño global

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        
        {/* Contenedor principal que crece para empujar el footer hacia abajo */}
        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalogo" element={<Catalogo />} />
            <Route path="/libro/:id" element={<BookDetail />} />
            <Route path="/prestamos" element={<div style={{padding: '50px', textAlign: 'center'}}><h2>Próximamente: Tus libros reservados</h2></div>} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;