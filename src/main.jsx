import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import PostsProvider from './contexts/PostsProvider.jsx'
import AuthProvider from './contexts/AuthProvider.jsx'

createRoot(document.getElementById('root')).render(

  <AuthProvider>
    <PostsProvider>
      <App />
    </PostsProvider>
  </AuthProvider>,
)
