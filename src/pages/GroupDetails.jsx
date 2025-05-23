import React, { useEffect, useState, useContext } from 'react'
import { useParams, useNavigate, Link } from 'react-router'
import AuthContext from '../context/AuthContext'
import { toast } from 'react-toastify'

const GroupDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)

  const [group, setGroup] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [joining, setJoining] = useState(false)

  useEffect(() => { document.title = 'Group Details | Hobby Hub' }, [])

  useEffect(() => {
    const fetchGroup = async () => {
      try {
        const res = await fetch(`https://hobby-hub-server-side-five.vercel.app/groups/${id}`)
        if (!res.ok) throw new Error(`Error: ${res.status}`)
        const data = await res.json()
        setGroup(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchGroup()
  }, [id])

  if (loading) return <div className="text-center mt-8">Loading group details...</div>
  if (error) return <div className="text-center mt-8 text-red-500">Error: {error}</div>
  if (!group) return <div className="text-center mt-8">Group not found</div>

  const isMember = user && group.members?.some(m => m.userEmail === user.email)
  const isFull = group.members && group.members.length >= group.maxMembers
  const isExpired = new Date(group.startDate) < new Date()

  const handleJoin = async () => {
    if (!user) {
      toast.error('Please login to join group')
      navigate('/auth/login')
      return
    }
    setJoining(true)
    try {
      const res = await fetch(`https://hobby-hub-server-side-five.vercel.app/groups/${id}/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userName: user.displayName, userEmail: user.email })
      })
      const result = await res.json()
      if (res.ok) {
        toast.success(result.message)
        setGroup(prev => ({
          ...prev,
          members: [...(prev.members || []), { userName: user.displayName, userEmail: user.email }]
        }))
      } else {
        toast.error(result.message || result.error)
      }
    } catch (err) {
      console.error(err)
      toast.error('Failed to join group')
    } finally {
      setJoining(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow">
        <img src={group.imageUrl} alt={group.groupName} className="w-full h-64 object-cover rounded mb-4" />
        <h1 className="text-2xl font-bold mb-2">{group.groupName}</h1>
        <p className="text-gray-600 mb-4">{group.hobbyCategory}</p>
        <p className="mb-4">{group.description}</p>
        <p className="text-gray-700 mb-2"><strong>Location:</strong> {group.meetingLocation}</p>
        <p className="text-gray-700 mb-2"><strong>Start Date:</strong> {new Date(group.startDate).toLocaleDateString()}</p>
        <p className="text-gray-700 mb-2"><strong>Created By:</strong> {group.userName} ({group.userEmail})</p>
        <p className="text-gray-700 mb-4"><strong>Created At:</strong> {new Date(group.createdAt).toLocaleString()}</p>
        <div className="mb-4">
          <strong>Members ({group.members?.length || 0}/{group.maxMembers}):</strong>
          <ul className="list-disc list-inside">
            {group.members?.map((m, idx) => (
              <li key={idx}>{m.userName} ({m.userEmail})</li>
            ))}
          </ul>
        </div>
        {isExpired ? (
          <p className="text-red-500 font-semibold mb-4">This group is no longer active.</p>
        ) : (
          <button
            onClick={handleJoin}
            disabled={joining || isMember || isFull}
            className={`px-4 py-2 rounded text-white ${isMember
              ? 'bg-green-500'
              : isFull
                ? 'bg-gray-500 cursor-not-allowed'
                : 'bg-blue-500 hover:bg-blue-600'} ${joining && 'opacity-50'}`}
          >
            {isMember ? 'Joined' : isFull ? 'Full' : joining ? 'Joining...' : 'Join Group'}
          </button>
        )}
        <Link to="/groups" className="inline-block ml-4 text-blue-500 hover:underline">
          Back to All Groups
        </Link>
      </div>
    </div>
  )
}

export default GroupDetails 