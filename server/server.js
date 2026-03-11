import express from "express"
import cors from "cors"
import db from "./db.js"

const app = express()

app.use(cors())
app.use(express.json({ limit: "50mb" }))
app.use(express.urlencoded({ limit: "50mb", extended: true }))

/* ================= POSTS ================= */

app.get("/posts",(req,res)=>{

  db.all("SELECT * FROM posts ORDER BY id DESC",(err,rows)=>{

    if(err){
      console.error(err)
      return res.status(500).json({error:"Erro ao buscar posts"})
    }

    res.json(rows)

  })

})

app.post("/posts",(req,res)=>{

  const {user,avatar,text,image,likes,date} = req.body

  db.run(
    "INSERT INTO posts(user,avatar,text,image,likes,date) VALUES(?,?,?,?,?,?)",
    [user,avatar,text,image,likes,date],
    function(err){

      if(err){
        console.error(err)
        return res.status(500).json({error:"Erro ao criar post"})
      }

      res.json({
        id:this.lastID,
        user,
        avatar,
        text,
        image,
        likes,
        date
      })

    }
  )

})

app.patch("/posts/:id",(req,res)=>{

  const {likes,text} = req.body
  const {id} = req.params

  if(likes !== undefined){

    db.run(
      "UPDATE posts SET likes=? WHERE id=?",
      [likes,id],
      function(err){

        if(err){
          console.error(err)
          return res.status(500).json({error:"Erro ao atualizar likes"})
        }

        res.json({success:true})

      }
    )

    return
  }

  if(text){

    db.run(
      "UPDATE posts SET text=? WHERE id=?",
      [text,id],
      function(err){

        if(err){
          console.error(err)
          return res.status(500).json({error:"Erro ao editar post"})
        }

        res.json({success:true})

      }
    )

    return
  }

})

app.delete("/posts/:id",(req,res)=>{

  const { id } = req.params

  db.run(
    "DELETE FROM posts WHERE id=?",
    [id],
    function(err){

      if(err){
        console.error(err)
        return res.status(500).json({error:"Erro ao deletar"})
      }

      if(this.changes === 0){
        return res.status(404).json({error:"Post não encontrado"})
      }

      res.json({success:true})

    }
  )

})

/* ================= COMMENTS ================= */

app.get("/comments",(req,res)=>{

  db.all("SELECT * FROM comments",(err,rows)=>{

    if(err){
      console.error(err)
      return res.status(500).json({error:"Erro ao buscar comentários"})
    }

    res.json(rows)

  })

})

app.post("/comments",(req,res)=>{

  const {postId,user,avatar,text,date} = req.body

  db.run(
    "INSERT INTO comments(postId,user,avatar,text,date) VALUES(?,?,?,?,?)",
    [postId,user,avatar,text,date],
    function(err){

      if(err){
        console.error(err)
        return res.status(500).json({error:"Erro ao criar comentário"})
      }

      res.json({
        id:this.lastID,
        postId,
        user,
        avatar,
        text,
        date
      })

    }
  )

})

app.delete("/comments/:id",(req,res)=>{

  const {id} = req.params

  db.run(
    "DELETE FROM comments WHERE id=?",
    [id],
    function(err){

      if(err){
        console.error(err)
        return res.status(500).json({error:"Erro ao deletar comentário"})
      }

      res.json({success:true})

    }
  )

})

/* ================= USERS ================= */

app.get("/users",(req,res)=>{

  db.all("SELECT * FROM users",(err,rows)=>{

    if(err){
      console.error(err)
      return res.status(500).json({error:"Erro ao buscar usuários"})
    }

    res.json(rows)

  })

})

app.post("/users",(req,res)=>{

  const {username,password,avatar} = req.body

  db.run(
    "INSERT INTO users(username,password,avatar) VALUES(?,?,?)",
    [username,password,avatar],
    function(err){

      if(err){
        console.error(err)
        return res.status(500).json({error:"Erro ao criar usuário"})
      }

      res.json({
        id:this.lastID,
        username,
        avatar
      })

    }
  )

})

app.patch("/users/:id",(req,res)=>{

  const {password} = req.body

  db.run(
    "UPDATE users SET password=? WHERE id=?",
    [password,req.params.id],
    function(err){

      if(err){
        console.error(err)
        return res.status(500).json({error:"Erro ao atualizar senha"})
      }

      res.json({success:true})

    }
  )

})

/* ================= SERVER ================= */

app.listen(3000,()=>{
  console.log("🚀 API rodando em http://localhost:3000")
  
})