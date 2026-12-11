import { useEffect, useState } from "react";
import { getUsers } from "../api";

function WritersPage() {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        let ignore = false;

        async function load() {
            try {
                const data = await getUsers();
                if (!ignore) setUsers(data);
            } catch (err) {
                if (!ignore) setError(err.message);
            } finally {
                if (!ignore) setLoading(false);
            }
        }

        load();

        return () => {
            ignore = true
        }
    },[]);


    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    return (
        <section className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold text-slate-800">Writers</h2>
            <ul className="mt-2 list-disc pl-5 text-slate-700">
                {users.map((user) => (
                    <li key={user.id}>{user.name}</li>
                ))}
        </ul>
        </section>
        )
}

export default WritersPage;