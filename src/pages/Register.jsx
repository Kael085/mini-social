import { useState } from "react"
import { registerUser } from "../services/api"
import { Link, useNavigate } from "react-router-dom"
import { showToast } from "../utils/toast"

export default function Register(){

  const [name,setName] = useState("")
  const [username,setUsername] = useState("")
  const [password,setPassword] = useState("")
  const [avatar,setAvatar] = useState("")

  const navigate = useNavigate()

  async function handleRegister(e){

    e.preventDefault()

    if(!name || !username || !password){

      showToast("Preencha todos os campos","error")
      return

    }

    await registerUser({
      name,
      username,
      password,
      avatar
    })

    showToast("Conta criada com sucesso")

    navigate("/")

  }

  return(

    <div className="login-container">

      <div className="login-box">

        <h1>Criar conta</h1>

        <form className="login-form" onSubmit={handleRegister}>

          <input
          type="text"
          placeholder="Nome completo"
          value={name}
          onChange={(e)=>setName(e.target.value)}
          />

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

          <button type="submit">
          Cadastrar
          </button>

        </form>

        <p className="register-link">
        Já tem conta? <Link to="/">Entrar</Link>
        </p>

      </div>

    </div>

  )

}