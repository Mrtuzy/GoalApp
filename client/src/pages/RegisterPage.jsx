import { useState, useEffect } from "react"
import { toast } from 'react-toastify'
import { FaUserPlus } from 'react-icons/fa'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { register, reset } from '../features/auth/authSlice'
import Spinner from "../components/Spinner"
const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  })


  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { user, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth
  )
  useEffect(() => {
    if (isError) {
      toast.error(message)
    }

    if (isSuccess || user) {
      navigate('/')
    }

    dispatch(reset())
  }, [user, isError, isSuccess, message, navigate, dispatch])


  const OnChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const { name, email, password, confirmPassword } = formData
  const onSubmit = (e) => {
    e.preventDefault()
    if (password !== confirmPassword) {
      toast.error("Passwords do not match")
    } else {
      const userData = {
        name,
        email,
        password,
      }

      dispatch(register(userData))
      toast.success("Form submitted successfully")
    }
  }

  if (isLoading) {
    return <Spinner />
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-cyan-100 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md border border-blue-100">
        <div className="flex flex-col items-center mb-6">
          <FaUserPlus className="text-4xl text-blue-500 mb-2" />
          <h2 className="text-2xl font-bold text-blue-700 mb-1">Kayıt Ol</h2>
        </div>
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            id="name"
            name="name"
            placeholder="Adınız"
            value={name}
            onChange={OnChange}
            autoComplete="off"
          />
          <input
            type="email"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            id="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={OnChange}
            autoComplete="off"
          />
          <input
            type="password"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            id="password"
            name="password"
            placeholder="Şifre"
            value={password}
            onChange={OnChange}
            autoComplete="off"
          />
          <input
            type="password"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            id="confirmPassword"
            name="confirmPassword"
            placeholder="Şifreyi Onayla"
            value={confirmPassword}
            onChange={OnChange}
            autoComplete="off"
          />
          <button type="submit" className="bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 cursor-pointer active:scale-95 transition shadow-md flex items-center justify-center gap-2">
            <FaUserPlus className="text-lg" /> Kayıt Ol
          </button>
        </form>
      </div>
    </div>
  )
}

export default RegisterPage