import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/sidebar/Sidebar'
import Home from './components/home/Home'
import Galeria from './components/galeria/Galeria'
import Configuracoes from './components/configuracoes/Configuracoes'
import Adicionar from './components/adicionar/Adicionar'

function App() {

  return (
    <BrowserRouter>
      <main className="main-container">
        <Sidebar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/galeria-de-fotos" element={<Galeria/>} />
          <Route path="/adicionar-ensaio" element={<Adicionar/>} />
          <Route path="/configuracoes" element={<Configuracoes/>} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
