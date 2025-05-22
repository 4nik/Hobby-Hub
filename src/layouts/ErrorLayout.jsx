import React, { useEffect } from 'react'
import { Link } from 'react-router'
import notFoundImg from '../assets/not-found.png'

const ErrorLayout = () => {
  useEffect(() => {
    document.title = 'Page Not Found | Hobby Hub'
  }, [])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <img src={notFoundImg} alt="Page Not Found" className="max-w-md mb-8" />
      <h1 className="text-3xl font-bold mb-4">Are you lost?</h1>
      <p className="mb-6 text-gray-600">Sorry, the page you visited does not exist.</p>
      <Link to="/" className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded">
        Go back to Home
      </Link>
    </div>
  )
}

export default ErrorLayout 