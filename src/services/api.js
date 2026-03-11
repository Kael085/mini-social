const API_URL = "http://localhost:3000"

/* helper para verificar erros */
async function handleResponse(res){

  if(!res.ok){
    const text = await res.text()
    throw new Error(text || "Erro na API")
  }

  return res.json()
}

/* criar usuário */
export async function registerUser(user){

  const res = await fetch(`${API_URL}/users`,{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify(user)
  })

  return handleResponse(res)
}

/* atualizar senha */
export async function updateUserPassword(id,password){

  const res = await fetch(`${API_URL}/users/${id}`,{
    method:"PATCH",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({ password })
  })

  return handleResponse(res)
}

/* buscar usuários */
export async function getUsers(){

  const res = await fetch(`${API_URL}/users`)

  return handleResponse(res)
}

/* buscar posts */
export async function getPosts(){

  const res = await fetch(`${API_URL}/posts`)

  return handleResponse(res)
}

/* criar post */
export async function createPost(text,image,user){

  if(!text && !image) return

  const res = await fetch(`${API_URL}/posts`,{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({
      user: user?.username || "usuario",
      avatar: user?.avatar || "https://i.pravatar.cc/40",
      text: text || "",
      image: image || null,
      likes:0,
      date: new Date().toISOString()
    })
  })

  return handleResponse(res)
}

/* editar post */
export async function updatePost(id,text){

  const res = await fetch(`${API_URL}/posts/${id}`,{
    method:"PATCH",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({ text })
  })

  return handleResponse(res)
}

/* deletar post */
export async function deletePost(id){

  const res = await fetch(`${API_URL}/posts/${id}`,{
    method:"DELETE"
  })

  if(!res.ok){
    throw new Error("Erro ao deletar post")
  }

}

/* curtir post */
export async function updatePostLikes(id,likes){

  const res = await fetch(`${API_URL}/posts/${id}`,{
    method:"PATCH",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({ likes })
  })

  return handleResponse(res)
}

/* buscar comentários */
export async function getComments(){

  const res = await fetch(`${API_URL}/comments`)

  return handleResponse(res)
}

/* criar comentário */
export async function createComment(postId,text,user){

  if(!text) return

  const res = await fetch(`${API_URL}/comments`,{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({
      postId,
      user: user?.username || "usuario",
      avatar: user?.avatar || "https://i.pravatar.cc/30",
      text,
      date: new Date().toISOString()
    })
  })

  return handleResponse(res)
}

/* deletar comentário */
export async function deleteComment(id){

  const res = await fetch(`${API_URL}/comments/${id}`,{
    method:"DELETE"
  })

  if(!res.ok){
    throw new Error("Erro ao deletar comentário")
  }

}