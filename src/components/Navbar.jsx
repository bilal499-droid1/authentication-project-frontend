import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast} from 'react-toastify';

import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import axios from 'axios'

import { ToastContainer } from 'react-toastify'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navigate = useNavigate()
  const {userData, backendUrl, setUserData, setIsLoggedin} = useContext(AppContext)

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#' },
    { name: 'Services', href: '#' },
    { name: 'Contact', href: '#' }
  ]

  const sendVerificationOtp = async() => {
     try {
      if (userData?.isAccountVerified) {
        toast.info('Your email is already verified')
        return
      }
      // sending the cookies first
      axios.defaults.withCredentials = true 
      const {data} = await axios.post(backendUrl + '/api/auth/send-verify-otp', {
        userId: userData?._id
      }, {
        withCredentials: true
      })
      if(data.success){
        navigate('/email-verify')
        toast.success(data.message)
      }else{
        toast.error(data?.message || 'Failed to send verification code')
      }
     } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Failed to send verification code')
     }
  }

  const AuthButtons = () => (
    <div className="flex items-center space-x-4">
      <button 
        onClick={() => navigate('/SignUp')} 
        className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
      >
        Sign Up
      </button>
      <button 
        onClick={() => navigate('/Login')} 
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
      >
        Login <img src={assets.arrow_icon} alt="arrow" className="inline-block w-4 h-4 ml-1"/>
      </button>
    </div>
  )
  const UserInitial = () => (
    <div className="relative group">
      <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold text-lg hover:bg-blue-700 transition-colors duration-200 cursor-pointer">
        {userData?.name ? userData.name[0].toUpperCase() : 'U'}
      </div>
      
      {/* Dropdown Menu */}
      <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
        <div className="py-1">
          {!userData?.isAccountVerified && (
            <button 
              onClick={sendVerificationOtp}
              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
            >
              Verify Email
            </button>
          )}
          <button 
  onClick={async () => {
    try {
      // Call logout API
      await axios.post(`${backendUrl}/api/auth/logout`, {}, {
        withCredentials: true
      })
      
      // Clear local state
      setUserData(null)
      setIsLoggedin(false)
      navigate('/')
    } catch (error) {
      console.error('Logout error:', error)
      // Even if API fails, clear local state
      setUserData(null)
      setIsLoggedin(false)
      navigate('/')
    }
  }}
  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
>
  Logout
</button>
        </div>
      </div>
    </div>
  )

  return (
    <nav className="bg-white shadow-lg border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src={assets.logo} 
              alt="logo" 
              className="w-28 sm:w-32 h-auto transition-transform duration-300 hover:scale-105" 
            />
          </div>

          {/* Navigation Links - Hidden on mobile, visible on desktop */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href} 
                className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Auth Buttons - Hidden on mobile, visible on desktop */}
          <div className="hidden md:block">
            {userData ? <UserInitial /> : <AuthButtons />}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 transition-colors duration-200"
            >
              <span className="sr-only">Open main menu</span>
              {/* Hamburger Icon */}
              <svg
                className={`${isMenuOpen ? 'hidden' : 'block'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              {/* Close Icon */}
              <svg
                className={`${isMenuOpen ? 'block' : 'hidden'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden bg-white border-t border-gray-200`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {/* Navigation Links */}
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href} 
              className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
          
          {/* Auth Buttons - Same component, different styling for mobile */}
          <div className="pt-4 pb-3 border-t border-gray-200">
            {userData ? (
              <div className="flex items-center justify-center py-2">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold text-xl hover:bg-blue-700 transition-colors duration-200 cursor-pointer">
                  {userData?.name ? userData.name[0].toUpperCase() : 'U'}
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <button 
                  onClick={() => navigate('/SignUp')} 
                  className="text-gray-700 hover:text-blue-600 block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
                >
                  Sign Up
                </button>
                <button 
                  onClick={() => navigate('/Login')} 
                  className="bg-blue-600 hover:bg-blue-700 text-white block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 shadow-md"
                >
                  Login <img src={assets.arrow_icon} alt="arrow" className="inline-block w-4 h-4 ml-1"/>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar