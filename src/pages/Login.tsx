import { useState, useEffect } from "react"
import { Eye, EyeOff } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Illustration from "@/assets/illustration.png"
import GoogleIcon from "@/components/icons/IconGoogle"
import { loginWithEmail, loginWithGoogle, clearError } from "@/store/authSlice"
import type { RootState } from "@/store"

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [emailError, setEmailError] = useState("")
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isAuthenticated, error } = useSelector((state: RootState) => state.auth)

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/todo")
    }
  }, [isAuthenticated, navigate])

  useEffect(() => {
    return () => {
      dispatch(clearError())
    }
  }, [dispatch])

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setEmailError("")

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address.")
      return
    }

    dispatch(loginWithEmail({ email, password }))
  }

  const handleGoogleLogin = () => {
    const googleEmail = prompt("Enter your Google email:")
    if (!googleEmail) return

    if (!validateEmail(googleEmail)) {
      setEmailError("Please enter a valid email address.")
      return
    }

    const name = googleEmail
      .split("@")[0]
      .replace(/[._-]/g, " ")
      .replace(/\b\w/g, c => c.toUpperCase())

    dispatch(loginWithGoogle({ email: googleEmail, name }))
  }

  return (
    <div className="flex min-h-screen bg-white text-slate-800">
      <div className="hidden lg:flex w-1/2 flex-col justify-center items-center bg-[#F8FAFF] p-12 relative overflow-hidden">
        <img
          src={Illustration}
          alt="Login Illustration"
          width={667}
          className="w-full max-w-lg object-contain relative z-10"
        />
      </div>

      <div className="flex w-full lg:w-1/2 flex-col justify-center items-center p-8 relative overflow-hidden">
        
        <div className="absolute -top-10 right-12 w-[220px] h-[220px] hidden md:block pointer-events-none z-0">
          <div className="absolute top-0 left-5 w-full h-full p-4 rounded-[16px] border-[3px] border-dashed border-[#D6E2F6]">
            <div className="w-full h-full bg-[#EDF3FF] rounded-[12px]" />
          </div>
        </div>

        <div className="absolute -bottom-10 -left-6 w-[220px] h-[220px] hidden md:block pointer-events-none z-0">
          <div className="absolute -top-5 -left-5 w-full h-full p-4 rounded-[16px] border-[3px] border-dashed border-[#D6E2F6]">
            <div className="w-full h-full bg-[#EDF3FF] rounded-[12px]" />
          </div>
        </div>

        <div className="w-full max-w-md space-y-8 z-10">
          <div className="space-y-2">
            <h1 className="text-[2.25rem] font-medium tracking-tight text-[#444] mb-8">Welcome Back</h1>
          </div>


          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-600 font-normal">
                Email <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setEmailError(""); dispatch(clearError()); }}
                className={`py-6 bg-white placeholder:text-slate-300 shadow-sm ${emailError ? 'border-red-500 focus-visible:ring-red-500' : 'border-slate-200'}`}
                required
              />
              {emailError && (
                <p className="text-red-500 text-sm mt-1">{emailError}</p>
              )}
            </div>

            <div className="space-y-2 relative">
              <Label htmlFor="password" className="text-slate-600 font-normal">
                Password <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); dispatch(clearError()); }}
                  className={`py-6 pr-10 bg-white placeholder:text-slate-300 shadow-sm ${error ? 'border-red-500 focus-visible:ring-red-500' : 'border-slate-200'}`}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
              {error && (
                <p className="text-red-500 text-sm mt-1">Password is incorrect</p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full bg-[#154886] hover:bg-[#153465] text-white py-6 text-base font-normal rounded-md mt-4 shadow-md transition-all active:scale-[0.98]"
            >
              Sign In
            </Button>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-3 text-slate-300 tracking-wider">
                  Or
                </span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={handleGoogleLogin}
              className="w-full py-6 border-slate-200 text-slate-600 font-normal rounded-md shadow-sm hover:bg-slate-50 flex items-center justify-center gap-2"
            >
             <GoogleIcon/>
              Sign in with Google
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
