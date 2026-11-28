import { BrowserRouter, Routes,  Route } from "react-router"
import HomePage from "./pages/HomePage"
import GamesPage from "./pages/GamesPage"
import GameDetailPage from "./pages/GameDetailPage"
import GameFormPage from "./pages/GameFormPage"
import NotFoundPage from "./pages/NotFoundPage"

function App() {
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/games" element={<GamesPage />} />
        <Route path="/games/:id" element={<GameDetailPage />} />
        <Route path="/games/create" element={<GameFormPage />} />
        <Route path="/games/:id/edit" element={<GameFormPage />} />
        <Route path="/*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
