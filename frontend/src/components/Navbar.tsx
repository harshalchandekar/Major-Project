import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ScanSearch, Menu, X, LogIn, LogOut, User } from 'lucide-react'
import { useAuth } from './AuthProvider'
import { supabase } from '../lib/supabase'
import { toast } from 'sonner'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const { user } = useAuth()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const links = user ? [
    { to: '/', label: 'Home' },
    { to: '/analyze', label: 'Analyze' },
    { to: '/history', label: 'History' },
  ] : [
    { to: '/#how-it-works', label: 'How it works' },
    { to: '/#why-choose-us', label: 'Why Choose Us' },
    { to: '/#testimonials', label: 'Testimonial' },
  ]

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut()
      toast.success('Successfully signed out')
    } catch (error) {
      toast.error('Error signing out')
    }
  }

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className={`fixed top-0 left-0 right-0 z-50 px-6 py-3 transition-all duration-300 ${scrolled || mobileOpen ? 'bg-background/95 backdrop-blur-md border-b border-white/10 shadow-sm' : 'bg-transparent'
          }`}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <img src="/leaflogo.png" alt="Logo" className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105" />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map(({ to, label }) => {
              const isHashLink = to.startsWith('/#')
              const isActive = !isHashLink && location.pathname === to

              if (isHashLink) {
                return (
                  <a
                    key={to}
                    href={to}
                    className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 text-text-muted hover:text-text-primary hover:bg-white/5"
                  >
                    {label}
                  </a>
                )
              }

              return (
                <Link
                  key={to}
                  to={to}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                    ? 'bg-accent/10 text-accent'
                    : 'text-text-muted hover:text-text-primary hover:bg-white/5'
                    }`}
                >
                  {label}
                </Link>
              )
            })}

            <div className="w-px h-6 bg-white/10 mx-2" />

            {user ? (
              <>
                <Link to="/analyze" className="ml-2 btn-primary text-sm py-2 px-4 mr-4">
                  <ScanSearch size={15} />
                  Analyze
                </Link>
                <div className="flex items-center gap-3 border-l border-white/10 pl-4">
                  <span className="text-sm text-text-muted flex items-center gap-1">
                    <User size={14} />
                    {user.email?.split('@')[0]}
                  </span>
                  <button
                    onClick={handleSignOut}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-text-muted hover:text-red-400 hover:bg-white/5 transition-all flex items-center gap-1.5"
                  >
                    <LogOut size={15} />
                    Sign Out
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3 ml-2">
                <Link to="/auth" state={{ mode: 'signin' }} className="px-4 py-2 rounded-lg text-sm font-medium text-text-muted hover:text-text-primary hover:bg-white/5 transition-all flex items-center gap-1.5">
                  <LogIn size={15} />
                  Sign In
                </Link>
                <Link to="/auth" state={{ mode: 'signup' }} className="btn-primary text-sm py-2 px-4">
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg text-text-muted hover:text-text-primary hover:bg-white/5 transition-all"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[57px] left-0 right-0 z-40 md:hidden px-6 pb-5 pt-3 bg-background/95 backdrop-blur-md border-b border-white/10"
          >
            <div className="flex flex-col gap-1">
              {links.map(({ to, label }) => {
                const isHashLink = to.startsWith('/#')
                const isActive = !isHashLink && location.pathname === to

                if (isHashLink) {
                  return (
                    <a
                      key={to}
                      href={to}
                      onClick={() => setMobileOpen(false)}
                      className="px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 text-text-muted hover:text-text-primary hover:bg-white/5"
                    >
                      {label}
                    </a>
                  )
                }

                return (
                  <Link
                    key={to}
                    to={to}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                      ? 'bg-accent/10 text-accent'
                      : 'text-text-muted hover:text-text-primary hover:bg-white/5'
                      }`}
                  >
                    {label}
                  </Link>
                )
              })}

              <div className="h-px bg-white/10 my-2" />

              {user ? (
                <>
                  <Link to="/analyze" className="btn-primary text-sm py-3 px-4 mt-2 justify-center mb-2" onClick={() => setMobileOpen(false)}>
                    <ScanSearch size={15} />
                    Analyze Now
                  </Link>
                  <div className="h-px bg-white/10 my-2" />
                  <div className="px-4 py-2 text-sm text-text-muted flex items-center gap-2">
                    <User size={16} className="text-accent" />
                    {user.email}
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="px-4 py-3 rounded-lg text-sm font-medium text-left text-text-muted hover:text-red-400 hover:bg-white/5 transition-all flex items-center gap-2"
                  >
                    <LogOut size={16} />
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/auth"
                    state={{ mode: 'signin' }}
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-3 rounded-lg text-sm font-medium text-text-muted hover:text-text-primary hover:bg-white/5 transition-all flex items-center gap-2"
                  >
                    <LogIn size={16} />
                    Sign In
                  </Link>
                  <Link to="/auth" state={{ mode: 'signup' }} onClick={() => setMobileOpen(false)} className="btn-primary text-sm py-3 px-4 mt-2 justify-center">
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}



// Extracted code for logo - to be used later 

{/* <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(34,197,94,0.5)] transition-all duration-300">
              <Leaf size={16} className="text-black" />

            </div> */}
// <div className='flex flex-row gap-3 items-center justify-center'>
//   <img src="public/logo.png" alt="Logo" className='h-24 w-48' />
{/* <h1 className="font-bold text-lg tracking-tight text-text-primary">
                LeafScan <span className="text-accent">AI</span>
              </h1> */}
// </div>
{/* <span className="font-bold text-lg tracking-tight text-text-primary">
              LeafScan <span className="text-accent">AI</span>
            </span> */}