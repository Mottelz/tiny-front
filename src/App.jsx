import { useContext } from "react";
import NewPostForm from "./components/NewPostForm";
import PostList from "./components/PostList";
import { AuthContext } from "./contexts/AuthContext";
import LoginForm from "./components/LoginForm";

function App() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-slate-100">
      <main className="mx-auto max-w-2xl p-6 space-y-6">
        <h1 className="text-3xl font-bold text-slate-800">tiny</h1>
        {user ? (<>
              <p className="text-slate-700">
                Logged in as {user.name}.{" "}
                <button onClick={logOut} className="text-indigo-600 underline">Log out</button>
              </p>
              <NewPostForm />
          </>
          ) : <LoginForm/>  }
        <PostList />
      </main>
    </div>
  )
}

export default App
