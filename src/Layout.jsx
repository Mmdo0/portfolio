import { Outlet } from 'react-router-dom'
import AnimatedBackground from './components/AnimatedBackground'
import ScrollProgressBar from './components/ui/ScrollProgressBar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

export default function Layout({ currentLang, onChangeLang }) {
  return (
    <div className="relative isolate min-h-screen flex flex-col overflow-x-clip">
      <AnimatedBackground />
      <ScrollProgressBar />
      <Navbar currentLang={currentLang} onChangeLang={onChangeLang} />
      <main className="relative z-10 flex-1">
        <Outlet />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  )
}
