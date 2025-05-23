import React, { useEffect, useState, useContext } from 'react'
import { useParams, useNavigate } from 'react-router'
import AuthContext from '../context/AuthContext'
import { toast } from 'react-toastify'
import bgFormLight from '../assets/bg-form-light.png'
import userLogo from '../assets/user-logo.png'

const UpdateGroup = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)

  const [form, setForm] = useState({
    groupName: '',
    category: '',
    description: '',
    location: '',
    maxMembers: '',
    startDate: '',
    imageURL: ''
  })
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    document.title = 'Update Group | Hobby Hub'
  }, [])

  useEffect(() => {
    const fetchGroup = async () => {
      try {
        const res = await fetch(`https://hobby-hub-server-side-five.vercel.app/groups/${id}`)
        if (!res.ok) throw new Error(`Error: ${res.status}`)
        const data = await res.json()
        setForm({
          groupName: data.groupName,
          category: data.hobbyCategory,
          description: data.description,
          location: data.meetingLocation,
          maxMembers: data.maxMembers.toString(),
          startDate: new Date(data.startDate).toISOString().substr(0, 10),
          imageURL: data.imageUrl
        })
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchGroup()
  }, [id])

  const handleChange = e => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleUpdate = async e => {
    e.preventDefault()
    setUpdating(true)
    try {
      const res = await fetch(`https://hobby-hub-server-side-five.vercel.app/groups/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          groupName: form.groupName,
          hobbyCategory: form.category,
          description: form.description,
          meetingLocation: form.location,
          maxMembers: form.maxMembers,
          startDate: form.startDate,
          imageUrl: form.imageURL,
          userEmail: user.email
        })
      })
      const result = await res.json()
      if (res.ok) {
        toast.success(result.message)
        navigate('/myGroups')
      } else {
        toast.error(result.message || result.error)
      }
    } catch (err) {
      console.error(err)
      toast.error('Failed to update group')
    } finally {
      setUpdating(false)
    }
  }

  if (loading) return <div className="text-center mt-8">Loading group data...</div>
  if (error) return <div className="text-center mt-8 text-red-500">Error: {error}</div>

  return (
    <div className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${bgFormLight})` }}>
      <div className="w-full max-w-lg p-8 border border-gray-200 rounded-lg bg-white shadow-md">
        <div className="flex justify-center mb-6">
          <img src={userLogo} alt="HobbyHub Logo" className="h-12 w-12 object-contain" />
        </div>
        <h1 className="text-2xl font-bold text-center mb-6">Update Group</h1>
        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <input
              name="groupName"
              type="text"
              required
              placeholder="Group Name"
              value={form.groupName}
              onChange={handleChange}
              className="w-full px-4 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <select
              name="category"
              required
              value={form.category}
              onChange={handleChange}
              className="w-full px-4 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Category</option>
              <option>Drawing & Painting</option>
              <option>Photography</option>
              <option>Video Gaming</option>
              <option>Fishing</option>
              <option>Running</option>
              <option>Cooking</option>
              <option>Reading</option>
              <option>Writing</option>
            </select>
          </div>
          <div>
            <textarea
              name="description"
              required
              rows="4"
              placeholder="Description"
              value={form.description}
              onChange={handleChange}
              className="w-full px-4 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>
          <div>
            <input
              name="location"
              type="text"
              required
              placeholder="Meeting Location"
              value={form.location}
              onChange={handleChange}
              className="w-full px-4 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <input
              name="maxMembers"
              type="number"
              required
              placeholder="Max Members"
              value={form.maxMembers}
              onChange={handleChange}
              className="w-full px-4 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <input
              name="startDate"
              type="date"
              required
              value={form.startDate}
              onChange={handleChange}
              className="w-full px-4 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <input
              name="imageURL"
              type="url"
              required
              placeholder="Image URL"
              value={form.imageURL}
              onChange={handleChange}
              className="w-full px-4 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <input
              name="userName"
              type="text"
              readOnly
              placeholder="User Name"
              value={user.displayName}
              className="w-full px-4 py-1 border border-gray-300 rounded bg-gray-100"
            />
          </div>
          <div>
            <input
              name="userEmail"
              type="email"
              readOnly
              placeholder="User Email"
              value={user.email}
              className="w-full px-4 py-1 border border-gray-300 rounded bg-gray-100"
            />
          </div>
          <button
            type="submit"
            disabled={updating}
            className="w-full py-1 bg-blue-500 hover:bg-blue-600 text-white rounded font-medium"
          >
            {updating ? 'Updating...' : 'Update'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default UpdateGroup 