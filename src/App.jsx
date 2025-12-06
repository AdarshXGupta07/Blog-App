import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import authService from './appwrite/auth'
import { login, logout } from './store/Authstore'

import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Home from './pages/Home'
import AllPosts from './pages/AllPosts'
import AddPost from './pages/AddPost'
import Post from './pages/Post'
import TestAppwrite from './pages/TestAppwrite'
import AuthLayout from './components/AuthLayout'
import { Login, Signup } from './components'

function App() {
  const [loading, setLoading] = useState(true)
  const [appReady, setAppReady] = useState(false)
  const dispatch = useDispatch()

  useEffect(() => {
    console.log("App.jsx - Initializing MegaBlog application");

    // Simulate app initialization
    const initializeApp = async () => {
      try {
        // Check authentication status
        const userData = await authService.getCurrentUser()
        console.log("App.jsx - Authentication check result:", userData ? "User authenticated" : "No user session");

        if (userData) {
          dispatch(login({ userData }))
        } else {
          dispatch(logout())
        }
      } catch (error) {
        console.error("App.jsx - Error during authentication check:", error);
        // Don't dispatch logout on Appwrite errors - just log and continue
        // This prevents the app from crashing when Appwrite is not configured
        dispatch(logout())
      } finally {
        setLoading(false)
        // Add a small delay for smooth transition
        setTimeout(() => {
          setAppReady(true)
        }, 300)
      }
    }

    initializeApp()
  }, [dispatch])

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-screen bg-hero-pattern flex items-center justify-center">
        <div className="text-center animate-fade-in">
          {/* Logo animation */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full blur-xl opacity-75 animate-pulse-slow"></div>
              <div className="relative bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-4 shadow-2xl">
                <svg className="w-12 h-12 text-white animate-pulse" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Loading text */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold gradient-text">MegaBlog</h1>
            <div className="flex items-center justify-center space-x-1 text-neutral-300">
              <span>Initializing</span>
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-secondary-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                <div className="w-2 h-2 bg-accent-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen bg-hero-pattern transition-opacity duration-500 ${appReady ? 'opacity-100' : 'opacity-0'}`}>
      <div className="relative">
        {/* Background decorative elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary-500/5 rounded-full blur-3xl"></div>
        </div>

        {/* Main content */}
        <div className="relative z-10">
          <Header />
          <main className="pt-24 pb-8 animate-fade-in">
            <Routes>
              <Route path='/' element={<Home />} />
              <Route path='/login' element={
                <AuthLayout authentication={false}>
                  <Login />
                </AuthLayout>
              } />
              <Route path='/signup' element={
                <AuthLayout authentication={false}>
                  <Signup />
                </AuthLayout>
              } />
              <Route path='/all-posts' element={
                <AuthLayout authentication={true}>
                  <AllPosts />
                </AuthLayout>
              } />
              <Route path='/add-post' element={
                <AuthLayout authentication={true}>
                  <AddPost />
                </AuthLayout>
              } />
              <Route path='/post/:slug' element={<Post />} />
              <Route path='/test' element={<TestAppwrite />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </div>
  )
}

export default App
