import { Link, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { token, logout } = useContext(AuthContext);
  const location = useLocation();

  // Helper to check if a link is active
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/70 backdrop-blur-xl border-b border-slate-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section with Hover Lift */}
          <Link 
            to="/" 
            className="group flex items-center gap-2.5 transition-transform duration-300 hover:-translate-y-0.5"
          >
            <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200 group-hover:rotate-12 transition-transform duration-500">
              <span className="text-white font-black text-lg">P</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-black text-slate-900 tracking-tighter">
                Photo<span className="text-indigo-600">App</span>
              </span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-0.5">Studio</span>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-1 sm:gap-4">
            {token ? (
              <>
                {/* Upload Link with Animated Underline */}
                <Link 
                  to="/upload" 
                  className={`relative px-4 py-2 text-sm font-bold transition-colors duration-300 group
                    ${isActive('/upload') ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900'}`}
                >
                  Upload
                  <span className={`absolute bottom-0 left-0 h-0.5 bg-indigo-600 transition-all duration-300 
                    ${isActive('/upload') ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                </Link>

                <Link 
                  to="/my" 
                  className={`relative px-4 py-2 text-sm font-bold transition-colors duration-300 group
                    ${isActive('/my') ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900'}`}
                >
                  My Photos
                  <span className={`absolute bottom-0 left-0 h-0.5 bg-indigo-600 transition-all duration-300 
                    ${isActive('/my') ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                </Link>

                <button 
                  onClick={logout}
                  className="ml-2 text-xs font-black uppercase tracking-widest text-white bg-slate-900 px-6 py-3 rounded-2xl hover:bg-red-500 hover:shadow-xl hover:shadow-red-100 transition-all duration-300 active:scale-90"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2 sm:gap-6">
                <Link 
                  to="/login" 
                  className="text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors px-4 py-2"
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="group relative inline-flex items-center justify-center px-6 py-3 font-bold text-white transition-all duration-300 bg-indigo-600 rounded-2xl hover:bg-indigo-700 hover:shadow-2xl hover:shadow-indigo-200 active:scale-95"
                >
                  <span className="relative">Join Studio</span>
                </Link>
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
}