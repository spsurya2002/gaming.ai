import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import FreeGames from './pages/FreeGames'
import PremiumGames from './pages/PremiumGames'
import PremiumGameDetail from './pages/PremiumGameDetail'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/free-games" element={<FreeGames />} />
            <Route path="/premium" element={<PremiumGames />} />
            <Route 
              path="/premium/:id" 
              element={
                <ProtectedRoute>
                  <PremiumGameDetail />
                </ProtectedRoute>
              } 
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App

