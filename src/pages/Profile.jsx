import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { getPosts } from "../services/api"

export default function Profile(){

  const { username } = useParams()

  const [posts,setPosts] = useState([])

  async function loadPosts(){

    const data = await getPosts()

    const userPosts = data.filter(
      post => post.user === username
    )

    setPosts(userPosts.reverse())
  }

  useEffect(()=>{
    loadPosts()
  },[])

  return(

    <div style={{maxWidth:"600px",margin:"auto"}}>

      <h1>Perfil</h1>

      <h2>{username}</h2>

      <p>{posts.length} posts</p>

      {posts.map(post => (

        <div
          key={post.id}
          style={{
            border:"1px solid #ddd",
            padding:"10px",
            marginTop:"10px"
          }}
        >

          <p>{post.text}</p>

          {post.image && (

            <img
              src={post.image}
              style={{
                width:"100%",
                borderRadius:"8px",
                marginTop:"10px"
              }}
            />

          )}

        </div>

      ))}

    </div>

  )
}