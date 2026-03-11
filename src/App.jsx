import { BrowserRouter, Routes, Route } from "react-router-dom"

import Login from "./pages/Login"
import Register from "./pages/Register"
import Feed from "./pages/Feed"
import ForgotPassword from "./pages/ForgotPassword"
import Profile from "./pages/Profile"
import EditPost from "./pages/EditPost"

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* autenticação */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* feed */}
        <Route path="/feed" element={<Feed />} />

        {/* perfil */}
        <Route path="/profile/:username" element={<Profile />} />

        {/* editar post */}
        <Route path="/edit-post/:id" element={<EditPost />} />

      </Routes>

    </BrowserRouter>
  )
}

export default App