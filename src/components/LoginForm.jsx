import { useContext, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router";

function LoginForm() {
    const { logIn } = useContext(AuthContext);
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            await logIn(email, password);
            navigate("/");
        } catch {
            setError("Wrong email or password");
        }
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 space-y-4">
            <input
                className="w-full border border-slate-300 rounded-lg px-3 py-2"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                className="w-full border border-slate-300 rounded-lg px-3 py-2"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
                type="submit"
                className="block ml-auto bg-indigo-600 text-white font-medium rounded-lg px-4 py-2 hover:bg-indigo-700"
            >
                Log in
            </button>
        </form>
    )
}

export default LoginForm;