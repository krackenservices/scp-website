import './index.css'
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import HomePage from './pages/Home'
import WhyPage from './pages/Why'
import IntegrationsPage from './pages/Integrations'
import SpecificationPage from './pages/Specification'
import SDKPage from './pages/SDK'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white font-['Inter',sans-serif] text-gray-900">
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/why" element={<WhyPage />} />
          <Route path="/spec" element={<SpecificationPage />} />
          <Route path="/sdk" element={<SDKPage />} />
          <Route path="/integrations" element={<IntegrationsPage />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

function Navigation() {
  const location = useLocation()

  return (
    <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-sm fixed w-full z-10">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">S</span>
          </div>
          <span className="font-semibold text-lg">SCP</span>
        </Link>
        <div className="flex items-center gap-6 text-sm text-gray-600">
          <Link
            to="/"
            className={`hover:text-gray-900 transition-colors ${location.pathname === '/' ? 'text-gray-900 font-medium' : ''}`}
          >
            Home
          </Link>
          <Link
            to="/why"
            className={`hover:text-gray-900 transition-colors ${location.pathname === '/why' ? 'text-gray-900 font-medium' : ''}`}
          >
            Why SCP?
          </Link>
          <Link
            to="/spec"
            className={`hover:text-gray-900 transition-colors ${location.pathname === '/spec' ? 'text-gray-900 font-medium' : ''}`}
          >
            Specification
          </Link>
          <Link
            to="/sdk"
            className={`hover:text-gray-900 transition-colors ${location.pathname === '/sdk' ? 'text-gray-900 font-medium' : ''}`}
          >
            SDK
          </Link>
          <Link
            to="/integrations"
            className={`hover:text-gray-900 transition-colors ${location.pathname === '/integrations' ? 'text-gray-900 font-medium' : ''}`}
          >
            Integrations
          </Link>
          <a
            href="https://github.com/krackenservices/scp-definition"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-900 transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </nav>
  )
}

function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-gray-100">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center">
            <span className="text-white font-bold text-xs">S</span>
          </div>
          <span className="font-medium">System Capability Protocol</span>
        </Link>
        <div className="flex items-center gap-6 text-sm text-gray-600">
          <Link to="/why" className="hover:text-gray-900 transition-colors">
            Why SCP?
          </Link>
          <Link to="/spec" className="hover:text-gray-900 transition-colors">
            Specification
          </Link>
          <Link to="/sdk" className="hover:text-gray-900 transition-colors">
            SDK
          </Link>
          <Link to="/integrations" className="hover:text-gray-900 transition-colors">
            Integrations
          </Link>
          <a
            href="https://github.com/krackenservices/scp-definition"
            className="hover:text-gray-900 transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <span>MIT License</span>
        </div>
      </div>
    </footer>
  )
}

export default App

