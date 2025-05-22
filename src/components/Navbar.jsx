import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router'
import AuthContext from '../context/AuthContext'
import hobbyHubLogo from '../assets/hobby-hub-logo.png'
import { toast } from 'react-toastify'

const Navbar = () => {
  const { user, loading, logOut } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await logOut()
      toast.success('Logged out successfully')
    } catch (err) {
      toast.error('Failed to log out')
    }
  }

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center">
          <Link to="/" className="flex items-center">
            <img src={hobbyHubLogo} alt="Hobby Hub" className="h-12 w-12 mr-2" />
            <span className="text-xl font-semibold text-gray-800">HobbyHub</span>
          </Link>
        </div>
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-gray-600 hover:text-gray-800">Home</Link>
          <Link to="/groups" className="text-gray-600 hover:text-gray-800">All Groups</Link>
          {user && (
            <>
              <Link to="/createGroup" className="text-gray-600 hover:text-gray-800">Create Group</Link>
              <Link to="/myGroups" className="text-gray-600 hover:text-gray-800">My Groups</Link>
            </>
          )}
        </div>
        <div className="flex items-center space-x-4">
          {loading ? (
            <span className="text-gray-600">Loading...</span>
          ) : user ? (
            <>
              <div className="relative group">
                <img title={user.displayName} src={user.photoURL} alt={user.displayName} className="h-8 w-8 rounded-full" />
                <div className="absolute right-0 mt-2 py-1 px-2 text-sm text-white bg-black bg-opacity-75 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                  {user.displayName}
                </div>
              </div>
              <button onClick={handleLogout} className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/auth/login" className="text-gray-600 hover:text-gray-800">Login</Link>
              <Link to="/auth/signup" className="text-gray-600 hover:text-gray-800">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
