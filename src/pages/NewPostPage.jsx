import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { Link } from "react-router";
import NewPostForm from "../components/NewPostForm";

function NewPostPage() {
    const { user } = useContext(AuthContext)

    if(!user) {
        return(
            <p className="text-slate-700">
                You need to <Link to="/login" className="text-indigo-600 underline">log in</Link>to write a post.
            </p>
        )
    }

    return <NewPostForm />
}


export default NewPostPage;