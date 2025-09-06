import { Link } from "react-router-dom"
import {FaSignInAlt, FaSignOutAlt, FaUser } from "react-icons/fa"
export const Headers = () => {
  return (
    <header className="bg-gradient-to-r from-blue-500 to-cyan-400 shadow-md pr-10 py-2 flex items-center justify-between">
      <div className="font-bold text-2xl text-white mx-4">MERN Demo</div>
      <nav className="flex gap-6">
        <Link to="/login" className="flex items-center gap-2 px-4 py-2 rounded-md text-white font-medium bg-white/10 hover:bg-white/20 transition">
          <FaSignInAlt /> Login
        </Link>
        <Link to="/register" className="flex items-center gap-2 px-4 py-2 rounded-md text-white font-medium bg-white/10 hover:bg-white/20 transition">
          <FaUser /> Register
        </Link>
        <Link to="/" className="flex items-center gap-2 px-4 py-2 rounded-md text-white font-medium bg-white/10 hover:bg-white/20 transition">
          <FaSignOutAlt /> Dashboard
        </Link>
      </nav>
    </header>
  );
}



