import { useState, useEffect } from "react"
import { useNavigate, Link } from "react-router-dom"
import { getUsers } from "../services/api"
import { showToast } from "../utils/toast"

export default function Login(){

  const [username,setUsername] = useState("")
  const [password,setPassword] = useState("")

  const [showReset,setShowReset] = useState(false)
  const [resetUsername,setResetUsername] = useState("")
  const [newPassword,setNewPassword] = useState("")

  const navigate = useNavigate()

  useEffect(()=>{
    const user = localStorage.getItem("user")

    if(user){
      navigate("/feed")
    }
  },[navigate])

  async function handleLogin(e){

    e.preventDefault()

    const users = await getUsers()

    const user = users.find(
      u => u.username === username && u.password === password
    )

    if(user){

      localStorage.setItem("user", JSON.stringify(user))

      showToast("Login realizado com sucesso!")

      navigate("/feed")

    }else{

      showToast("Usuário ou senha inválidos","error")

    }

  }

  async function handleReset(){

    if(!resetUsername || !newPassword){
      showToast("Preencha todos os campos","error")
      return
    }

    const users = await getUsers()

    const user = users.find(
      u => u.username === resetUsername
    )

    if(!user){
      showToast("Usuário não encontrado","error")
      return
    }

    showToast("Senha redefinida com sucesso!")

    setShowReset(false)

  }

  return(

    <div className="login-container">

      <div className="login-box">

        <h1>Entrar no MiniSocial</h1>

        <form className="login-form" onSubmit={handleLogin}>

          <input
            type="text"
            placeholder="Nome de usuário"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button
            type="button"
            className="forgot-password"
            onClick={()=>setShowReset(true)}
          >
            Esqueceu a senha?
          </button>

          <button type="submit">
            Entrar
          </button>

        </form>

        <p className="register-link">
          Não tem conta? <Link to="/register">Cadastre-se</Link>
        </p>

      </div>

      {showReset && (

        <div
          className="reset-overlay"
          onClick={()=>setShowReset(false)}
        >

          <div
            className="reset-box"
            onClick={(e)=>e.stopPropagation()}
          >

            <h2>Redefinir senha</h2>

            <input
              type="text"
              placeholder="Nome de usuário"
              value={resetUsername}
              onChange={(e)=>setResetUsername(e.target.value)}
            />

            <input
              type="password"
              placeholder="Nova senha"
              value={newPassword}
              onChange={(e)=>setNewPassword(e.target.value)}
            />

            <button onClick={handleReset}>
              Atualizar senha
            </button>

            <button
              className="cancel-button"
              onClick={()=>setShowReset(false)}
            >
              Cancelar
            </button>

          </div>

        </div>

      )}

    </div>

  )

}