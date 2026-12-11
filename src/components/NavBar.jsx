import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { Link, NavLink } from "react-router";

function linkClass({ isActive }) {
    return isActive ? "font-semibold text-indigo-600" : "text-slate-600 hover:text-indigo-600";
}

function NavBar(){
    const { user, logOut } = useContext(AuthContext);

    return (
        <nav className="flex items-center gap-4">
            <Link to="/" className="mr-auto text-3xl font-bold text-slate-800">tiny</Link>
            <NavLink to="/" className={linkClass}>Posts</NavLink>
            <NavLink to="/writers" className={linkClass}>Writers</NavLink>
            {
                user ? (
                <>
                    <NavLink to="/new" className={linkClass}>New Post</NavLink>
                    <button onClick={logOut} className="text-slate-600 hover:text-indigo-600">Log Out ({user.name})</button>
                </>) : (
                    <NavLink to="/login" className={linkClass}>Log In</NavLink>
                )
            }
        </nav>
    )
}

export default NavBar;