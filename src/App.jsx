import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/sidebar/Sidebar'
import Home from './components/home/Home'
import Galeria from './components/galeria/Galeria'
import Categoria from './components/categorias/Categorias'
import Configuracoes from './components/configuracoes/Configuracoes'

function App() {

  return (
    <BrowserRouter>
      <main className="main-container">
        <Sidebar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/galeria-de-fotos" element={<Galeria/>} />
          <Route path="/categorias" element={<Categoria/>} />
          <Route path="/configuracoes" element={<Configuracoes/>} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
