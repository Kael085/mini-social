import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { getUsers, updateUserPassword } from "../services/api"
import { showToast } from "../utils/toast"

export default function ForgotPassword(){

  const [username,setUsername] = useState("")
  const [newPassword,setNewPassword] = useState("")

  const navigate = useNavigate()

  async function handleReset(e){

    e.preventDefault()

    if(!username || !newPassword){
      showToast("Preencha todos os campos","error")
      return
    }

    const users = await getUsers()

    const user = users.find(
      u => u.username === username
    )

    if(!user){
      showToast("Usuário não encontrado","error")
      return
    }

    await updateUserPassword(user.id,newPassword)

    showToast("Senha atualizada com sucesso!")

    navigate("/")

  }

  return(

    <div className="login-container">

      <div className="login-box">

        <h1>Redefinir senha</h1>

        <form className="login-form" onSubmit={handleReset}>

          <input
            type="text"
            placeholder="Nome de usuário"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Nova senha"
            value={newPassword}
            onChange={(e)=>setNewPassword(e.target.value)}
          />

          <button type="submit">
            Atualizar senha
          </button>

        </form>

        <p className="register-link">
          <Link to="/">Voltar para login</Link>
        </p>

      </div>

    </div>

  )

}