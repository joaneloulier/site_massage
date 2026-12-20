import { BrowserRouter, Route, Routes } from 'react-router'
import Menu from './components/Menu'
import Accueil from './pages/Accueil'
import Contact from './pages/Contact'
import Prestations from './pages/Prestations'

function App() {
  return (
    <BrowserRouter>
      <Menu />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/prestations" element={<Prestations />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
