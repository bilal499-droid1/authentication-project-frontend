import React, { useContext, useEffect, useMemo, useRef, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const EmailVerify = () => {
  const { backendUrl, userData, isLoggedin } = useContext(AppContext)
  const navigate = useNavigate()

  const inputCount = 6
  const [otpDigits, setOtpDigits] = useState(Array(inputCount).fill(''))
  const [submitting, setSubmitting] = useState(false)
  const [resending, setResending] = useState(false)

  const inputsRef = useRef([])

  const isFormComplete = useMemo(() => otpDigits.every(d => d !== ''), [otpDigits])

  useEffect(() => {
    isLoggedin && userData && userData.isAccountVerified && navigate('/')
  }, [isLoggedin, userData])

  useEffect(() => {
    if (inputsRef.current[0]) {
      inputsRef.current[0].focus()
    }
  }, [])

  const handleChange = (index, value) => {
    const digit = value.replace(/\D/g, '').slice(0, 1)
    setOtpDigits(prev => {
      const next = [...prev]
      next[index] = digit
      return next
    })
    if (digit && index < inputCount - 1) {
      inputsRef.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index, e) => {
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
    if (e.key === 'ArrowLeft' && index > 0) {
      inputsRef.current[index - 1]?.focus()
    }
    if (e.key === 'ArrowRight' && index < inputCount - 1) {
      inputsRef.current[index + 1]?.focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, inputCount)
    if (!pasted) return
    const next = Array(inputCount).fill('')
    for (let i = 0; i < pasted.length; i += 1) {
      next[i] = pasted[i]
    }
    setOtpDigits(next)
    const focusIndex = Math.min(pasted.length, inputCount - 1)
    inputsRef.current[focusIndex]?.focus()
  }

  const verifyOtp = async (e) => {
    e.preventDefault()
    if (!userData?._id) {
      toast.error('Please login again to verify your email')
      navigate('/login')
      return
    }
    const otp = otpDigits.join('')
    if (otp.length !== inputCount) {
      toast.error('Enter the 6-digit code')
      return
    }
    setSubmitting(true)
    try {
      const { data } = await axios.post(`${backendUrl}/api/auth/verify-account`, {
        userId: userData._id,
        otp
      }, { withCredentials: true })
      if (data?.success) {
        toast.success('Email verified successfully')
        navigate('/')
      } else {
        toast.error(data?.message || 'Verification failed')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Verification failed')
    } finally {
      setSubmitting(false)
    }
  }

  const resendCode = async () => {
    if (!userData?._id) {
      toast.error('Please login again to resend the code')
      navigate('/login')
      return
    }
    setResending(true)
    try {
      const { data } = await axios.post(`${backendUrl}/api/auth/send-verify-otp`, {
        userId: userData._id
      }, { withCredentials: true })
      if (data?.success) {
        toast.success('Verification code sent')
      } else {
        toast.error(data?.message || 'Could not send code')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not send code')
    } finally {
      setResending(false)
    }
  }

  return (
    <div style={{ maxWidth: 440, margin: '40px auto', padding: 20 }}>
      <h2 style={{ marginBottom: 10 }}>Verify your email</h2>
      {userData?.isAccountVerified ? (
        <p style={{ color: '#16a34a', marginBottom: 20 }}>Your account is already verified.</p>
      ) : (
        <p style={{ color: '#555', marginBottom: 20 }}>Enter the 6-digit code sent to your email.</p>
      )}

      {!userData?.isAccountVerified && (
      <form onSubmit={verifyOtp}>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'space-between', marginBottom: 16 }} onPaste={handlePaste}>
          {otpDigits.map((digit, idx) => (
            <input
              key={idx}
              ref={el => (inputsRef.current[idx] = el)}
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              style={{
                width: 48,
                height: 56,
                textAlign: 'center',
                fontSize: 22,
                border: '1px solid #ccc',
                borderRadius: 8
              }}
            />
          ))}
        </div>

        <button
          type="submit"
          disabled={!isFormComplete || submitting}
          style={{
            width: '100%',
            padding: '12px 16px',
            borderRadius: 8,
            border: 'none',
            background: (!isFormComplete || submitting) ? '#a5b4fc' : '#6366f1',
            color: 'white',
            cursor: (!isFormComplete || submitting) ? 'not-allowed' : 'pointer',
            marginBottom: 12
          }}
        >
          {submitting ? 'Verifying…' : 'Verify'}
        </button>
      </form>
      )}

      {!userData?.isAccountVerified && (
        <button
          type="button"
          onClick={resendCode}
          disabled={resending}
          style={{
            width: '100%',
            padding: '10px 16px',
            borderRadius: 8,
            border: '1px solid #ddd',
            background: 'white',
            cursor: resending ? 'not-allowed' : 'pointer'
          }}
        >
          {resending ? 'Sending…' : 'Resend code'}
        </button>
      )}
    </div>
  )
}

export default EmailVerify