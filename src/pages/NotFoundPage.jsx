import { Link } from "react-router";

function NotFoundPage() {
    return <p className="text-slate-700">There is no page here. <Link to="/" className="text-indigo-600 underline">Go Home</Link></p>
}

export default NotFoundPage;