import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import sqlogo from "../assets/sqlogo.png";
export default function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="w-full bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-3 focus:outline-none"
              aria-label="FreshSnap Home"
            >
              <div className="w-10 h-10 rounded-md bg-green-500 flex items-center justify-center text-white font-bold">
                <img src={sqlogo} alt="FreshSnap Logo" className="w-6 h-6" />
              </div>
              <div className="hidden sm:block">
                <div className="text-lg font-semibold text-gray-800">FreshSnap</div>
                <div className="text-xs text-gray-500">Freshness Tracking AI</div>
              </div>
            </button>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/#about" className="text-gray-700 hover:text-gray-900">About</Link>
            <Link to="/#faq" className="text-gray-700 hover:text-gray-900">FAQ</Link>
            <Link to="/#contact" className="text-gray-700 hover:text-gray-900">Contact</Link>
            <Link to="/privacy" className="text-gray-700 hover:text-gray-900">Privacy</Link>
            <button
              onClick={() => navigate("/app")}
              className="ml-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
            >
              Analyze
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              className="p-2 rounded-md text-gray-600 hover:bg-gray-100 focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {open ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {open && (
        <div className="md:hidden bg-white border-t shadow-sm">
          <div className="px-4 pt-4 pb-6 space-y-4">
            <Link to="/#about" onClick={() => setOpen(false)} className="block text-gray-700">About</Link>
            <Link to="/#faq" onClick={() => setOpen(false)} className="block text-gray-700">FAQ</Link>
            <Link to="/#contact" onClick={() => setOpen(false)} className="block text-gray-700">Contact</Link>
            <Link to="/privacy" onClick={() => setOpen(false)} className="block text-gray-700">Privacy</Link>
            <button
              onClick={() => { setOpen(false); navigate("/app"); }}
              className="w-full mt-2 px-4 py-2 bg-green-600 text-white rounded-md"
            >
              Analyze
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
