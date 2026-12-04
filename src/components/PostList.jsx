import Post from './Post';
import { useContext } from 'react';
import { PostsContext } from '../contexts/PostsContext';

function PostList() {

    const {posts, loading, error} = useContext(PostsContext);

    if (loading) {
        return <p className="text-slate-500">Loading...</p>
    }

    return (
        <div className="space-y-4">
            {error  && <p>{error}</p>}
            {posts.map((post) => {
                return <Post key={post.id} post={post} />
            })}
        </div>
    )
}

export default PostList