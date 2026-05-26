import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { SlideshowBackground } from '@/components/background/SlideshowBackground'
import { Navbar } from '@/components/layout/Navbar'
import { BottomNav } from '@/components/layout/BottomNav'
import { ImigongoLoader } from '@/components/patterns/ImigongoPattern'
import { HomePage } from '@/pages/HomePage'
import { AIWorkspacePage } from '@/pages/AIWorkspacePage'
import { AdminPage } from '@/pages/AdminPage'
import { trackPageView } from '@/lib/analytics'

function AppRoutes() {
  const location = useLocation()
  const isAi = location.pathname === '/ai'
  const isAdmin = location.pathname.startsWith('/admin')

  useEffect(() => {
    trackPageView(location.pathname)
  }, [location.pathname])

  return (
    <>
      {!isAi && !isAdmin && <SlideshowBackground />}
      {!isAi && <Navbar />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ai" element={<AIWorkspacePage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
      {!isAi && !isAdmin && <BottomNav />}
    </>
  )
}

export default function App() {
  const [booting, setBooting] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setBooting(false), 1200)
    return () => clearTimeout(t)
  }, [])

  if (booting) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050508]">
        <div className="text-center">
          <ImigongoLoader />
          <p className="mt-6 text-sm tracking-widest text-rwanda-gold uppercase">Rwanda Youth Idea Develop Hub</p>
        </div>
      </div>
    )
  }

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
