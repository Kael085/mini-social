import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { getPosts, updatePost } from "../services/api"
import { showToast } from "../utils/toast"

export default function EditPost(){

  const { id } = useParams()
  const navigate = useNavigate()

  const [text,setText] = useState("")

  async function loadPost(){

    const posts = await getPosts()

    const post = posts.find(p => p.id == id)

    if(post){
      setText(post.text)
    }

  }

  useEffect(()=>{
    loadPost()
  },[])

  async function handleUpdate(e){

    e.preventDefault()

    if(!text){
      showToast("Digite algo","error")
      return
    }

    await updatePost(id,text)

    showToast("Post atualizado")

    navigate("/feed")

  }

  return(

    <div style={{maxWidth:"500px",margin:"auto"}}>

      <h1>Editar post</h1>

      <form onSubmit={handleUpdate}>

        <textarea
          value={text}
          onChange={(e)=>setText(e.target.value)}
          style={{width:"100%",height:"120px"}}
        />

        <button type="submit">
          Atualizar
        </button>

      </form>

    </div>

  )

}