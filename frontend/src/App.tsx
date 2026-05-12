import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'sonner'
import { AuthProvider } from './components/AuthProvider'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Auth from './pages/Auth'
import Analyze from './pages/Analyze'
import Results from './pages/Results'
import History from './pages/History'
import BackgroundEffect from './components/BackgroundEffect'
import Footer from './components/Footer'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 30_000,
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-background text-text-primary transition-colors duration-300 relative flex flex-col">
            {/* Global Edge Glow */}
            <div className="pointer-events-none fixed inset-0 z-[100] shadow-[inset_0_0_80px_rgba(34,197,94,0.05),inset_0_0_150px_rgba(34,197,94,0.02)]" />
            
            <BackgroundEffect />
            
            <Navbar />
            <main className="flex-1 flex flex-col relative z-10">
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/analyze" element={<ProtectedRoute><Analyze /></ProtectedRoute>} />
                <Route path="/results" element={<ProtectedRoute><Results /></ProtectedRoute>} />
                <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
              </Routes>
            </main>
            <Footer />
            <Toaster
              theme="dark"
              position="top-right"
              toastOptions={{
                style: {
                  background: '#161616',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: '#f5f5f5',
                  fontFamily: 'Inter, sans-serif',
                },
              }}
            />
          </div>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  )
}

export default App
