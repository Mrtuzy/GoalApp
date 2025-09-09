import { Link, useNavigate } from "react-router-dom"
import {FaSignInAlt, FaSignOutAlt, FaUser, FaPowerOff } from "react-icons/fa"
import { useSelector, useDispatch } from 'react-redux'
import { logout, reset } from '../features/auth/authSlice'
export const Headers = () => {

  
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)

  const onLogout = () => {
    dispatch(logout())
    dispatch(reset())
    navigate('/')
  }

  return (
    <header className="bg-gradient-to-r from-blue-500 to-cyan-400 shadow-md pr-10 py-2 flex items-center justify-between">
      <div className="font-bold text-2xl text-white mx-4">MERN Demo</div>
      <nav className="flex gap-6 items-center">
        {!user && (
          <>
            <Link to="/login" className="flex items-center gap-2 px-4 py-2 rounded-md text-white font-medium bg-white/10 hover:bg-white/20 transition">
              <FaSignInAlt /> Login
            </Link>
            <Link to="/register" className="flex items-center gap-2 px-4 py-2 rounded-md text-white font-medium bg-white/10 hover:bg-white/20 transition">
              <FaUser /> Register
        </Link>
        </>
        )}
        <Link to="/" className="flex items-center gap-2 px-4 py-2 rounded-md text-white font-medium bg-white/10 hover:bg-white/20 transition">
          <FaSignOutAlt /> Dashboard
        </Link>
        {user && (
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-md text-white font-medium bg-red-500 hover:bg-red-600 transition shadow-md"
            title="Çıkış Yap"
          >
            <FaPowerOff className="text-lg" /> Logout
          </button>
        )}
      </nav>
    </header>
  );
}



