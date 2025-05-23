import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'

const AllGroups = () => {
  useEffect(() => { document.title = 'All Groups | Hobby Hub' }, [])
  const [groups, setGroups] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const res = await fetch('https://hobby-hub-server-side-five.vercel.app/groups')
        if (!res.ok) throw new Error(`Error: ${res.status}`)
        const data = await res.json()
        setGroups(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchGroups()
  }, [])

  if (loading) return <div className="text-center mt-8">Loading groups...</div>
  if (error) return <div className="text-center mt-8 text-red-500">Error: {error}</div>

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">All Groups</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map(group => (
          <div key={group._id} className="border border-gray-200 rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow">
            <img src={group.imageUrl} alt={group.groupName} className="h-48 w-full object-cover"/>
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">{group.groupName}</h2>
              <p className="text-gray-600 mb-4">{group.hobbyCategory}</p>
              <div className="flex justify-between items-center">
                <Link to={`/group/${group._id}`} className="text-blue-500 hover:underline">See More</Link>
                <span className="text-gray-500 text-sm">{new Date(group.startDate).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AllGroups 