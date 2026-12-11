import { useEffect } from "react";
import { useState } from "react";
import { useParams, Link } from "react-router";
import { getPost } from "../api";

function PostPage() {
    const { id } = useParams(); // /post/5 => id = 5
    const [post, setPost] = useState(null);
    const [error, setError] = useState("");

    useEffect(()=>{
        let ignore;
        async function load(){
            try {
                const data = await getPost(id);
                if (!ignore) setPost(data);
            } catch(err) {
                if(!ignore) setError(err.message)
            }
        }

        load()

        return () => {
            ignore = true
        }
    }, [id])

    if (error) return <p className="text-sm text-red-600">{error}</p>;
    if (post === null) return <p className="text-slate-500">Loading post...</p>;

    return (
    <article className="bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-semibold text-slate-800">{post.title}</h2>
        <p className="text-sm text-slate-500">by {post.author.name}</p>
        <p className="text-slate-700 mt-4">{post.content}</p>
        <Link to="/" className="inline-block mt-6 text-indigo-600 underline">All  posts</Link>
    </article>
    )
}

export default PostPage;