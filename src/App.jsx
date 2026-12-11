import { Routes, Route } from "react-router";
import NavBar from "./components/NavBar"
import PostList from "./components/PostList";
import LoginForm from "./components/LoginForm";
import NotFoundPage from "./pages/NotFoundPage";
import NewPostPage from "./pages/NewPostPage";
import WritersPage from "./pages/WritersPage";
import PostPage from "./pages/PostPage";

function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <main className="mx-auto max-w-2xl p-6 space-y-6">
        <NavBar />
        <Routes>
          <Route path="/" element={<PostList/>} />
          <Route path="/login" element={<LoginForm/>} />
          <Route path="/new" element={<NewPostPage />} />
          <Route path="/writers" element={<WritersPage />} />
          <Route path="/post/:id" element={<PostPage />}/>
          <Route path="*" element={<NotFoundPage/>} />
        </Routes>
      </main>
    </div>
  )
}

export default App
