import { useContext } from "react"
import { PostsContext } from "../contexts/PostsContext"
import { AuthContext } from "../contexts/AuthContext"
import { Link } from "react-router";

function Post({post}) {

    const { removePost } = useContext(PostsContext);
    const { user } = useContext(AuthContext);
    const canDelete = user !== null && (user.id === post.authorId || user.role === "admin")
    
    return (
        <article className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold text-slate-800"><Link to={`/post/${post.id}`}>{post.title}</Link></h2>
            <p className="text-sm text-slate-500">by {post.author.name}</p>
            <p className="text-slate-700 mt-2">{post.content}</p>
            {canDelete && <button
                onClick={() => removePost(post.id)}
                className="block ml-auto text-sm text-red-600 border border-red-300 rounded-lg px-3 py-1 hover:bg-red-50 mt-4"
            >
                Delete
            </button>}
        </article>
    )
}

export default Post