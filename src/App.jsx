import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage    from './pages/LoginPage'
import SetupPage    from './pages/SetupPage'
import ProfilePage  from './pages/ProfilePage'
import AppShell     from './pages/AppShell'
import './styles/global.css'

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/"        element={<LoginPage />} />
      <Route path="/setup"   element={<SetupPage />} />
      <Route path="/profile" element={<ProfilePage />} />

      {/* App unificado: home + DMs */}
      <Route path="/app/*"   element={<AppShell />} />

      {/* Redirects de rotas antigas */}
      <Route path="/home"    element={<Navigate to="/app" replace />} />
      <Route path="/chat"    element={<Navigate to="/app" replace />} />

      <Route path="*"        element={<Navigate to="/" replace />} />
    </Routes>
  </BrowserRouter>
)

export default App
