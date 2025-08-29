import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import Page404 from './pages/Page404.jsx'
import LandingPage from './pages/LandingPage.jsx'
import PokedexPage from './pages/PokedexPage.jsx'

function App () {
  return (
    <main>
        <Router defaultComponent={Page404}>
          <Routes>
            <Route path='/' element={<LandingPage />} />
            <Route path='/pokedex' element={<PokedexPage />} />
            <Route path='*' element={<Page404 />} />
          </Routes>
        </Router>
    </main>
  )
}

export default App