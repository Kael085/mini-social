export default function CommentsBox({
comments,
post,
user,
removeComment,
handleComment
}){

return(

<div className="comments">

{comments
.filter(c=>c.postId===post.id)
.map(c=>(

<div key={c.id} className="comment">

<strong>{c.user}</strong> {c.text}

{user?.username===c.user && (

<button onClick={()=>removeComment(c.id)}>
🗑
</button>

)}

</div>

))}

<input
placeholder="Comentar..."
onKeyDown={(e)=>{
if(e.key==="Enter"){
handleComment(post.id,e.target.value)
e.target.value=""
}
}}
/>

</div>

)

}