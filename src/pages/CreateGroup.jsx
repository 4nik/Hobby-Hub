import React, { useState, useContext, useEffect } from 'react'
import { useNavigate } from 'react-router'
import AuthContext from '../context/AuthContext'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import bgFormLight from '../assets/bg-form-light.png'
import userLogo from '../assets/user-logo.png'

const CreateGroup = () => {
    useEffect(() => {
        document.title = 'Create Group | Hobby Hub'
    }, [])

    const { user } = useContext(AuthContext)
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)

    const handleCreateGroup = async (e) => {
        e.preventDefault()
        setLoading(true)
        const form = e.target
        const data = {
            groupName: form.groupName.value,
            category: form.category.value,
            description: form.description.value,
            location: form.location.value,
            maxMembers: form.maxMembers.value,
            startDate: form.startDate.value,
            imageURL: form.imageURL.value,
            userName: user?.displayName || '',
            userEmail: user?.email || ''
        }
        try {
            const response = await fetch('https://hobby-hub-server-side-five.vercel.app/groups', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    groupName: data.groupName,
                    hobbyCategory: data.category,
                    description: data.description,
                    meetingLocation: data.location,
                    maxMembers: data.maxMembers,
                    startDate: data.startDate,
                    imageUrl: data.imageURL,
                    userName: data.userName,
                    userEmail: data.userEmail
                })
            })
            const result = await response.json()
            if (response.ok) {
                toast.success(result.message)
                navigate('/myGroups')
            } else {
                toast.error(result.error || 'Failed to create group')
            }
        } catch (error) {
            console.error(error)
            toast.error('Failed to create group')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat dark:bg-gray-900" style={{ backgroundImage: `url(${bgFormLight})` }}>
            <div className="w-full max-w-lg p-8 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 shadow-md">
                <div className="flex justify-center mb-6">
                    <img src={userLogo} alt="HobbyHub Logo" className="h-12 w-12 object-contain" />
                </div>
                <h1 className="text-2xl font-bold text-center mb-6 text-gray-900 dark:text-white">Create Group</h1>
                <form onSubmit={handleCreateGroup} className="space-y-4">
                    <div>
                        <input
                            name="groupName"
                            type="text"
                            required
                            placeholder="Group Name"
                            className="w-full px-4 py-1 border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                        />
                    </div>
                    <div>
                        <select
                            name="category"
                            required
                            className="w-full px-4 py-1 border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        >
                            <option value="" className="text-gray-500 dark:text-gray-400">Select Category</option>
                            <option className="text-gray-900 dark:text-white">Drawing & Painting</option>
                            <option className="text-gray-900 dark:text-white">Photography</option>
                            <option className="text-gray-900 dark:text-white">Video Gaming</option>
                            <option className="text-gray-900 dark:text-white">Fishing</option>
                            <option className="text-gray-900 dark:text-white">Running</option>
                            <option className="text-gray-900 dark:text-white">Cooking</option>
                            <option className="text-gray-900 dark:text-white">Reading</option>
                            <option className="text-gray-900 dark:text-white">Writing</option>
                        </select>
                    </div>
                    <div>
                        <textarea
                            name="description"
                            required
                            rows="4"
                            placeholder="Description"
                            className="w-full px-4 py-1 border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                        ></textarea>
                    </div>
                    <div>
                        <input
                            name="location"
                            type="text"
                            required
                            placeholder="Meeting Location"
                            className="w-full px-4 py-1 border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                        />
                    </div>
                    <div>
                        <input
                            name="maxMembers"
                            type="number"
                            required
                            placeholder="Max Members"
                            className="w-full px-4 py-1 border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                        />
                    </div>
                    <div>
                        <input
                            name="startDate"
                            type="date"
                            required
                            className="w-full px-4 py-1 border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                    </div>
                    <div>
                        <input
                            name="imageURL"
                            type="url"
                            required
                            placeholder="Image URL"
                            className="w-full px-4 py-1 border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                        />
                    </div>
                    <div>
                        <input
                            name="userName"
                            type="text"
                            placeholder="User Name"
                            readOnly
                            value={user?.displayName || ''}
                            className="w-full px-4 py-1 border border-gray-300 dark:border-gray-600 rounded bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-400"
                        />
                    </div>
                    <div>
                        <input
                            name="userEmail"
                            type="email"
                            placeholder="User Email"
                            readOnly
                            value={user?.email || ''}
                            className="w-full px-4 py-1 border border-gray-300 dark:border-gray-600 rounded bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-400"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-1 bg-blue-500 hover:bg-blue-600 text-white rounded font-medium"
                    >
                        {loading ? 'Creating...' : 'Create'}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default CreateGroup 