import NewPostForm from "./components/NewPostForm";
import PostList from "./components/PostList"

function App() {

  return (
    <div className="min-h-screen bg-slate-100">
      <main className="mx-auto max-w-2xl p-6 space-y-6">
        <h1 className="text-3xl font-bold text-slate-800">tiny</h1>
        <NewPostForm />
        <PostList />
      </main>
    </div>
  )
}

export default App
