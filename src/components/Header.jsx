import React, { useEffect } from 'react'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import 'react-toastify/dist/ReactToastify.css';
import { assets } from '../assets/assets'

const Header = () => {
  const {userData} = useContext(AppContext)
  
  // Debug: Log userData to see what we're getting
  console.log('Header - userData:', userData)
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        {/* Header Image */}
        <div className="mb-8 sm:mb-12">
          <div className="relative inline-block">
            <img 
              src={assets.header_img} 
              alt="header" 
              className="w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 rounded-full object-cover shadow-2xl border-4 border-white transform hover:scale-105 transition-transform duration-500 hover:rotate-3" 
            />
            {/* Decorative elements */}
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full animate-bounce"></div>
            <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-pink-400 rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Main Heading */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-4 leading-tight">
            Hey! {userData?.name || "Chai Code Developer"}
            <img 
              className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 aspect-square inline-block ml-2 animate-bounce" 
              src={assets.hand_wave}  
              alt="hand waves" 
            />
          </h1>
        </div>

        {/* Sub Heading */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-600 mb-4">
            Welcome to our App
          </h2>
        </div>

        {/* Description */}
        <div className="mb-8 sm:mb-12 max-w-2xl mx-auto">
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed">
            Let's start Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
            <span className="block sm:inline"> Experience the power of modern development.</span>
          </p>
        </div>

        {/* Call to Action Button */}
        <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
          <button className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-8 rounded-full text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 border-0 focus:outline-none focus:ring-4 focus:ring-blue-300">
            Get Started!
            <svg className="inline-block w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
          
          <button className="w-full sm:w-auto bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3 px-8 rounded-full text-lg shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 border-2 border-gray-200 hover:border-gray-300 focus:outline-none focus:ring-4 focus:ring-gray-200">
            Learn More
          </button>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-16 h-16 bg-purple-200 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute bottom-20 left-20 w-12 h-12 bg-pink-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-40 right-20 w-24 h-24 bg-yellow-200 rounded-full opacity-20 animate-bounce"></div>

        {/* Stats Section */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-3xl mx-auto">
          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="text-3xl font-bold text-blue-600 mb-2">100+</div>
            <div className="text-gray-600 font-medium">Happy Users</div>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="text-3xl font-bold text-purple-600 mb-2">50+</div>
            <div className="text-gray-600 font-medium">Projects</div>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="text-3xl font-bold text-pink-600 mb-2">24/7</div>
            <div className="text-gray-600 font-medium">Support</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Header