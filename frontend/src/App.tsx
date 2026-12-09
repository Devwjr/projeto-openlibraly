import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { Home } from './pages/Home'
import { Favoritos } from './pages/Favoritos'
import { DetalhesLivro } from './pages/DetalhesLivro'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favoritos" element={<Favoritos />} />
        <Route path="/livros/:id" element={<DetalhesLivro />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
