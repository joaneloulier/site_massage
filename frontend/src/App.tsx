import { BrowserRouter, Route, Routes } from 'react-router'
import Menu from './components/Menu'
import Accueil from './pages/Accueil'
import Contact from './pages/Contact'
import Prestations from './pages/Prestations'
import Reserver from './pages/Reserver'

function App() {
  return (
    <BrowserRouter>
      <Menu />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/prestations" element={<Prestations />} />
        <Route path="/reserver" element={<Reserver />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
