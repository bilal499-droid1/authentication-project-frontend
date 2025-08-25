import {createContext} from "react"
import { useState, useEffect, useCallback } from "react"
import { ToastContainer, toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
export const AppContext = createContext()

export const AppContextProvider = (props)=>{

    axios.defaults.withCredentials = true 

    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const [isLoggedin, setIsLoggedin] = useState(false)
    const [userData, setUserData] = useState(null)
    const [isLoading, setIsLoading] = useState(true) // Add loading state

    const getAuthState = async ()=>{
        try {
            // Add withCredentials: true to send cookies for authentication
            const {data} = await axios.get(backendUrl + '/api/auth/is-auth', {
                withCredentials: true
            })
            if(data.success){
                setIsLoggedin(true)
                // Get user details immediately after successful auth check
                getUserDetails()
            } else {
                setIsLoading(false) // Set loading to false when auth check completes
            }
        } catch (error) {
            // Silently handle 401 errors - this is expected when user is not logged in
            if (error.response?.status === 401) {
                // User is not authenticated, which is normal
                setUserData(null)
                setIsLoggedin(false)
                setIsLoading(false) // Set loading to false when auth check completes
                return
            }
            
            // Only log and show errors for unexpected issues
            console.error('Auth check error:', error)
            if (error.response?.status !== 401) {
                toast.error(error.response?.data?.message || 'Authentication check failed')
            }
            setUserData(null)
            setIsLoggedin(false)
            setIsLoading(false) // Set loading to false when auth check completes
        }
    }

    const getUserDetails = useCallback(async ()=>{
        try {
            console.log('Getting user details...')
            // Include credentials to send cookies for authentication
            const {data} = await axios.get(backendUrl + '/api/user/get-user-details', {
                withCredentials: true
            })
            console.log('User details response:', data)
            if(data.success) {
                // The backend returns user data in data.data property
                // The backend API responds with an object like:
                // { success: true, data: { ...userData } }
                // So, user data is accessed via data.data
                const userDataToSet = data.data
                setUserData(userDataToSet)
                setIsLoggedin(true)
                setIsLoading(false) // Set loading to false when user details are loaded
                console.log('User data set:', userDataToSet)
            } else {
                setUserData(null)
                setIsLoggedin(false)
                setIsLoading(false) // Set loading to false when user details fail
            }
        } catch (error) {
            console.log('Error getting user details:', error)
            setUserData(null)
            setIsLoggedin(false)
            setIsLoading(false) // Set loading to false when user details fail
            // Only show error toast if it's not a 401 (unauthorized) error
            if (error.response?.status !== 401) {
                toast.error(error.response?.data?.message || 'Something went wrong')
            }
        }
    }, [backendUrl])

    // Only use one useEffect to check authentication on app load
    useEffect(()=>{
       getAuthState()
    },[])

   const value = {
      backendUrl,
      isLoggedin,
      setIsLoggedin,
      userData,
      setUserData,
      isLoading, // Add loading state to context
      getUserDetails,
      getAuthState
   }
    return (
        <AppContext.Provider value={value}>
                {props.children}
        </AppContext.Provider>
    )
}