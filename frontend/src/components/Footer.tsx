import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="relative mt-auto border-t border-white/10 bg-background/50 backdrop-blur-md pb-8 pt-12 z-40">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 group mb-4">
              <img src="/logo.png" alt="Logo" className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105" />
            </Link>
            <p className="text-text-muted text-sm max-w-sm mt-4">
              Empowering farmers and plant enthusiasts with AI-driven disease recognition. Instantly and accurately diagnose plant health.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-text-primary mb-4">Product</h3>
            <ul className="space-y-3">
              <li><Link to="/#how-it-works" className="text-sm text-text-muted hover:text-accent transition-colors">How it works</Link></li>
              <li><Link to="/analyze" className="text-sm text-text-muted hover:text-accent transition-colors">Analyze Plant</Link></li>
              <li><Link to="/history" className="text-sm text-text-muted hover:text-accent transition-colors">Scan History</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-text-primary mb-4">Legal</h3>
            <ul className="space-y-3">
              <li><Link to="#" className="text-sm text-text-muted hover:text-accent transition-colors">Privacy Policy</Link></li>
              <li><Link to="#" className="text-sm text-text-muted hover:text-accent transition-colors">Terms of Service</Link></li>
              <li><Link to="#" className="text-sm text-text-muted hover:text-accent transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-text-muted">
            © {new Date().getFullYear()} LeafScan AI. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm font-medium">
            <a href="#" className="text-text-muted hover:text-accent transition-colors">Twitter</a>
            <a href="#" className="text-text-muted hover:text-accent transition-colors">GitHub</a>
            <a href="#" className="text-text-muted hover:text-accent transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
