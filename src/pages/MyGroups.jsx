import React, { useEffect, useState, useContext } from 'react'
import { useNavigate } from 'react-router'
import AuthContext from '../context/AuthContext'
import { toast } from 'react-toastify'

const MyGroups = () => {
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()
  const [groups, setGroups] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => { document.title = 'My Groups | Hobby Hub' }, [])

  useEffect(() => {
    const fetchMyGroups = async () => {
      if (!user) return
      try {
        const res = await fetch(`https://hobby-hub-server-side-five.vercel.app/mygroups?email=${encodeURIComponent(user.email)}`)
        if (!res.ok) throw new Error(`Error: ${res.status}`)
        const data = await res.json()
        setGroups(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchMyGroups()
  }, [user])

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this group?')) return
    try {
      const res = await fetch(`https://hobby-hub-server-side-five.vercel.app/groups/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userEmail: user.email })
      })
      const result = await res.json()
      if (res.ok) {
        toast.success(result.message)
        setGroups(prev => prev.filter(g => g._id !== id))
      } else {
        toast.error(result.message || result.error)
      }
    } catch (err) {
      console.error(err)
      toast.error('Failed to delete group')
    }
  }

  if (loading) return <div className="text-center mt-8">Loading your groups...</div>
  if (error) return <div className="text-center mt-8 text-red-500">Error: {error}</div>

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">My Groups</h1>
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Start Date</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {groups.map(group => (
            <tr key={group._id}>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{group.groupName}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{group.hobbyCategory}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{group.meetingLocation}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{new Date(group.startDate).toLocaleDateString()}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button onClick={() => navigate(`/updateGroup/${group._id}`)} className="text-indigo-600 hover:text-indigo-900 mr-4">Update</button>
                <button onClick={() => handleDelete(group._id)} className="text-red-600 hover:text-red-900">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default MyGroups 