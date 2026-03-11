import { useEffect, useState } from "react"
import {
  getPosts,
  createPost,
  deletePost,
  updatePostLikes,
  getComments,
  createComment
} from "../services/api"

import { showToast } from "../utils/toast"
import { useNavigate } from "react-router-dom"
import { FiMessageCircle, FiTrash2, FiEdit2, FiCornerDownRight } from "react-icons/fi"
import { FiHeart } from "react-icons/fi"
import { FaHeart } from "react-icons/fa"
export default function Feed(){

  const [posts,setPosts] = useState([])
  const [comments,setComments] = useState([])
  const [text,setText] = useState("")
  const [image,setImage] = useState(null)
  const [preview,setPreview] = useState(null)
  const [openComments,setOpenComments] = useState({})
  const [posting,setPosting] = useState(false)
  const [likedPosts,setLikedPosts] = useState({})

  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem("user")) || {}

  /*TIME FORMAT*/

  function formatTime(date){

    const now = new Date()
    const postDate = new Date(date)

    const diff = Math.floor((now - postDate) / 1000)

    const minutes = Math.floor(diff / 60)
    const hours = Math.floor(diff / 3600)
    const days = Math.floor(diff / 86400)

    if(minutes < 1) return "agora"
    if(minutes < 60) return `há ${minutes}m`
    if(hours < 24) return `há ${hours}h`
    return `há ${days}d`

  }

  /*LOAD*/

  async function loadPosts(){
    try{
      const data = await getPosts()
      setPosts(data.reverse())
    }catch{
      showToast("Erro ao carregar posts","error")
    }
  }

  async function loadComments(){
    try{
      const data = await getComments()
      setComments(data || [])
    }catch{
      showToast("Erro ao carregar comentários","error")
    }
  }

  useEffect(()=>{

    loadPosts()
    loadComments()

   const interval = setInterval(()=>{
  loadPosts()
  loadComments()
},3000)

    return ()=>clearInterval(interval)

  },[])

  /*IMAGE*/

  function handleImageUpload(e){

    const file = e.target.files[0]
    if(!file) return

    const reader = new FileReader()

    reader.onloadend = ()=>{
      setImage(reader.result)
      setPreview(reader.result)
    }

    reader.readAsDataURL(file)
  }

  /*POST*/

  async function handlePost(){

    if(posting) return

    if(!text.trim() && !image){
      showToast("Digite algo ou envie uma imagem","error")
      return
    }

    const postText = text
    const postImage = image

    setText("")
    setImage(null)
    setPreview(null)

    setPosting(true)

    try{

      await createPost(postText,postImage,user)

      showToast("Post publicado!")

      loadPosts()

    }catch{
      showToast("Erro ao publicar post","error")
    }

    setPosting(false)
  }

  /*LIKE*/

  async function likePost(post){

    if(likedPosts[post.id]) return

    try{

      await updatePostLikes(post.id, post.likes + 1)

      setPosts(prev =>
        prev.map(p =>
          p.id === post.id ? {...p, likes:p.likes + 1} : p
        )
      )

      setLikedPosts(prev => ({
        ...prev,
        [post.id]: true
      }))

    }catch{
      showToast("Erro ao curtir post","error")
    }

  }

  /*DELETE*/

  async function removePost(id){

    try{

      await deletePost(id)
      await loadPosts()

      showToast("Post removido")

    }catch{
      showToast("Erro ao remover post","error")
    }

  }

  /*COMMENT */

  async function handleComment(postId,text){

    if(!text.trim()) return

    try{

      await createComment(postId,text,user)
      loadComments()

    }catch{
      showToast("Erro ao comentar","error")
    }

  }

  async function toggleComments(postId){

    await loadComments()

    setOpenComments(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }))

  }

  /* LOGOUT*/

  function logout(){
    localStorage.removeItem("user")
    navigate("/")
  }

  /*UI */

  return(

    <div className="feed-container">

      <div className="feed-header">

        <h1>MiniSocial</h1>

        <button className="logout-btn" onClick={logout}>
          Sair
        </button>

      </div>

      {/* POST BOX */}

      <div className="post-box">

        <div className="post-input-row">

          <img
            src={user.avatar || "https://i.pravatar.cc/40"}
            className="avatar"
            alt="avatar"
          />

          <input
            className="post-input"
            placeholder="Comece um thread..."
            value={text}
            onChange={(e)=>setText(e.target.value)}
          />

        </div>

        <div className="post-actions-row">

          <label className="image-btn">
            📷
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              hidden
            />
          </label>

          <button className="post-btn" onClick={handlePost}>
            Postar
          </button>

        </div>

        {preview && (
          <img
            src={preview}
            alt="preview"
            className="preview-image"
          />
        )}

      </div>

      {/* POSTS */}

      {posts.map(post => {

        const postComments = comments.filter(c => c.postId === post.id)

        return(

          <div className="post-card" key={post.id}>

            <img
              className="avatar"
              src={post.avatar || "https://i.pravatar.cc/40"}
              alt="avatar"
            />

            <div className="post-content">

              <div className="post-header">

                <strong>{post.user}</strong>

                <span className="post-date">
                  {formatTime(post.date)}
                </span>

              </div>

              <p className="post-text">{post.text}</p>

              {post.image && (
                <img
                  src={post.image}
                  className="post-image"
                  alt="post"
                />
              )}

              {/* ACTIONS */}

              <div className="post-actions">

                <button
onClick={()=>likePost(post)}
className="icon-btn"
>

{likedPosts[post.id] ? (
<FaHeart className="heart-icon liked"/>
) : (
<FiHeart className="heart-icon"/>
)}

<span>{post.likes}</span>

</button>
                <button onClick={()=>toggleComments(post.id)}>
                  <FiMessageCircle /> {postComments.length}
                </button>

                {user?.username === post.user && (
                  <button onClick={()=>removePost(post.id)}>
                    <FiTrash2 />
                  </button>
                )}

              </div>

              {/* COMMENTS */}

              {openComments[post.id] && (

                <div className="comments-section">

                  {postComments.map(c => (

                    <div key={c.id} className="comment">

                      <img
                        src="https://i.pravatar.cc/30"
                        className="comment-avatar"
                        alt="avatar"
                      />

                      <div className="comment-content">

                        <div className="comment-header">

                      <strong className="comment-user">
                       {c.user}
                      </strong>

                       <span className="comment-time">
                      · {formatTime(c.date)}
                      </span>

                      </div>

                        <p className="comment-text">
                          {c.text}
                        </p>

                      </div>

                    </div>

                  ))}

                  <input
                    placeholder="Responder..."
                    className="comment-input"
                    onKeyDown={(e)=>{

                      if(e.key === "Enter"){

                        const value = e.target.value.trim()

                        if(!value) return

                        handleComment(post.id,value)

                        e.target.value=""

                      }

                    }}
                  />

                </div>

              )}

            </div>

          </div>

        )

      })}

    </div>

  )

}