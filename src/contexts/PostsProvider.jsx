import { PostsContext } from "./PostsContext";
import { useState, useEffect } from "react";
import { createPost, deletePost, getPosts } from '../api';


function PostsProvider({ children }) {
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

    async function addPost(newPost) {
        const post = await createPost(newPost);
        setPosts((prev) => [post, ...prev]);
    }

    async function removePost(id) {
        try {
            await deletePost(id);
            setPosts((prev) => prev.filter((post) => post.id !== id))
        } catch (err) {
            setError(err.message)
        }
    }

    return (
    <PostsContext value={{posts, loading, error, addPost, removePost}}>
        {children}
    </PostsContext>
    )
}

export default PostsProvider;