import React, { useContext, useMemo, useRef, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'

const ResetPassword = () => {
  const navigate = useNavigate()
  const { backendUrl } = useContext(AppContext)

  const [step, setStep] = useState('request') // 'request' | 'verify'
  const [email, setEmail] = useState('')
  const [otpDigits, setOtpDigits] = useState(Array(6).fill(''))
  const [newPassword, setNewPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const inputsRef = useRef([])
  const isOtpComplete = useMemo(() => otpDigits.every(d => d !== ''), [otpDigits])

  useEffect(() => {
    if (step === 'verify' && inputsRef.current[0]) {
      inputsRef.current[0].focus()
    }
  }, [step])

  const handleOtpChange = (index, value) => {
    const digit = value.replace(/\D/g, '').slice(0, 1)
    setOtpDigits(prev => {
      const next = [...prev]
      next[index] = digit
      return next
    })
    if (digit && index < 5) {
      inputsRef.current[index + 1]?.focus()
    }
  }

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (otpDigits[index]) {
        setOtpDigits(prev => {
          const next = [...prev]
          next[index] = ''
          return next
        })
      } else if (index > 0) {
        inputsRef.current[index - 1]?.focus()
        setOtpDigits(prev => {
          const next = [...prev]
          next[index - 1] = ''
          return next
        })
      }
    }
    if (e.key === 'ArrowLeft' && index > 0) inputsRef.current[index - 1]?.focus()
    if (e.key === 'ArrowRight' && index < 5) inputsRef.current[index + 1]?.focus()
  }

  const handleOtpPaste = (e) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!pasted) return
    const next = Array(6).fill('')
    for (let i = 0; i < pasted.length; i += 1) next[i] = pasted[i]
    setOtpDigits(next)
    const focusIndex = Math.min(pasted.length, 5)
    inputsRef.current[focusIndex]?.focus()
  }

  const requestOtp = async (e) => {
    e.preventDefault()
    if (!email) {
      toast.error('Please enter your email')
      return
    }
    setLoading(true)
    try {
      const { data } = await axios.post(`${backendUrl}/api/auth/send-password-reset-otp`, { email })
      if (data?.success) {
        toast.success('Reset code sent to your email')
        setStep('verify')
      } else {
        toast.error(data?.message || 'Failed to send reset code')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send reset code')
    } finally {
      setLoading(false)
    }
  }

  const submitNewPassword = async (e) => {
    e.preventDefault()
    const otp = otpDigits.join('')
    if (otp.length !== 6) {
      toast.error('Enter the 6-digit code')
      return
    }
    if (!newPassword || newPassword.length < 6) {
      toast.error('Password must be at least 6 characters')
      return
    }
    setLoading(true)
    try {
      const { data } = await axios.post(`${backendUrl}/api/auth/verify-password-reset-otp`, {
        email,
        otp,
        newPassword
      })
      if (data?.success) {
        toast.success('Password reset successful. Please login.')
        navigate('/login')
      } else {
        toast.error(data?.message || 'Reset failed')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Reset failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">
      {/* Logo */}
      <img onClick={()=>navigate('/')}
        src={assets.logo} 
        alt="logo" 
        className="absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer transition-transform duration-300 hover:scale-105 z-10" 
      />

      {/* Decorative Background Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute top-40 right-10 w-16 h-16 bg-purple-200 rounded-full opacity-20 animate-bounce"></div>
      <div className="absolute bottom-20 left-20 w-12 h-12 bg-pink-200 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-40 right-20 w-24 h-24 bg-yellow-200 rounded-full opacity-20 animate-bounce"></div>

      <div className="flex items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-white/20">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                {step === 'request' ? 'Forgot Password' : 'Reset Password'}
              </h2>
              <p className="text-gray-600">
                {step === 'request' ? 'We will send a 6-digit code to your email' : 'Enter the code and your new password'}
              </p>
            </div>

            {step === 'request' ? (
              <form onSubmit={requestOtp} className="space-y-6">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    required
                    className="w-full pr-4 py-3 pl-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full ${loading ? 'bg-indigo-300' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'} text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300`}
                >
                  {loading ? 'Sending…' : 'Send Reset Code'}
                </button>
              </form>
            ) : (
              <form onSubmit={submitNewPassword} className="space-y-6">
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Enter 6-digit code</label>
                  <div className="flex gap-2 justify-between" onPaste={handleOtpPaste}>
                    {otpDigits.map((digit, idx) => (
                      <input
                        key={idx}
                        ref={el => (inputsRef.current[idx] = el)}
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(idx, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                        className="w-12 h-12 sm:w-12 sm:h-12 md:w-14 md:h-14 text-center text-xl border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="New Password"
                    required
                    className="w-full pr-4 py-3 pl-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading || !isOtpComplete}
                  className={`w-full ${loading || !isOtpComplete ? 'bg-indigo-300' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'} text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300`}
                >
                  {loading ? 'Submitting…' : 'Reset Password'}
                </button>

                <button
                  type="button"
                  onClick={() => setStep('request')}
                  className="w-full mt-2 text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
                >
                  Go back
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResetPassword