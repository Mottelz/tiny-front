import { getPosts, deletePost, createPost } from "./api";
import NewPostForm from "./components/NewPostForm";
import PostList from "./components/PostList"
import { useState, useEffect } from "react";

function App() {

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    
    async function load() {
      try {
        const data = await getPosts();
        if (!ignore) setPosts(data);
      } catch (err) {
        if(!ignore) setError(err.message);
      } finally {
        if(!ignore) setLoading(false);
      }
    }

    load();

    return () => {
      ignore = true;
    }
  }, [])

  async function onDelete(id) {
    try {
      await deletePost(id);
      setPosts((prev) => prev.filter((post) => post.id !== id)) 
    } catch (err) {
      setError(err.message);
    }
  }

  async function onAdd({ title, content }) {
    const post = await createPost({ title, content, authorId: 1})
    setPosts((prev) => [post, ...prev])
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <main className="mx-auto max-w-2xl p-6 space-y-6">
        <h1 className="text-3xl font-bold text-slate-800">tiny</h1>
        <NewPostForm onAdd={onAdd} />
        {loading && <p className="text-slate-500">Loading posts...</p>}
        {error && <p className="bg-red-50 border border-red-300 text-red-800 rounded-lg p-4">{error}</p>}
        <PostList posts={posts} onDelete={onDelete} />
      </main>
    </div>
  )
}

export default App
