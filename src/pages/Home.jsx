import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Typewriter } from 'react-simple-typewriter'
import { Fade } from 'react-awesome-reveal'

const Home = () => {
  useEffect(() => { document.title = 'Home | Hobby Hub' }, [])

  const slides = [
    {
      id: 1,
      title: 'Discover New Hobbies',
      description: 'Join groups that match your interests and meet new people.',
      image: 'https://i.postimg.cc/1twYx1sR/photography.png'
    },
    {
      id: 2,
      title: 'Share Your Passion',
      description: 'Lead a group and share your skills with others.',
      image: 'https://i.postimg.cc/1zTK5CJg/joyful-cooking.png'
    },
    {
      id: 3,
      title: 'Make Memories',
      description: 'Attend events, learn, and have fun with like-minded friends.',
      image: 'https://i.postimg.cc/TY9hcy8Q/gaming-experience.png'
    }
  ]

  const [current, setCurrent] = useState(0)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const [groups, setGroups] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const res = await fetch('http://localhost:3001/groups')
        if (!res.ok) throw new Error(`Error: ${res.status}`)
        const data = await res.json()
        const today = new Date()
        const upcoming = data.filter(g => new Date(g.startDate) >= today)
        setGroups(upcoming)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchGroups()
  }, [])

  const featured = groups.slice(0, 6)

  return (
    <div>
      <section className="relative w-full h-64 overflow-hidden">
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${idx === current ? 'opacity-100' : 'opacity-0'}`}
          >
            <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-white px-4">
              <h2 className="text-3xl font-bold mb-2">
                <Typewriter words={[slide.title]} cursor cursorStyle="|" loop={1} />
              </h2>
              <p className="max-w-xl text-center">{slide.description}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-6">Featured Groups</h2>
        {loading ? (
          <p>Loading groups...</p>
        ) : error ? (
          <p className="text-red-500">Error: {error}</p>
        ) : featured.length ? (
          <Fade cascade damping={0.1}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map(group => (
                <div key={group._id} className="border border-gray-200 rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow">
                  <img src={group.imageUrl} alt={group.groupName} className="h-48 w-full object-cover" />
                  <div className="p-4">
                    <h3 className="text-xl font-semibold mb-1">{group.groupName}</h3>
                    <p className="text-gray-600 mb-2">{group.hobbyCategory}</p>
                    <Link to={`/group/${group._id}`} className="text-blue-500 hover:underline">See More</Link>
                  </div>
                </div>
              ))}
            </div>
          </Fade>
        ) : (
          <p>No featured groups available.</p>
        )}
      </section>

      <section className="py-12 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow text-center">
              <h3 className="font-semibold text-xl mb-2">Browse Groups</h3>
              <p>Explore a variety of hobby groups near you and find your match.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow text-center">
              <h3 className="font-semibold text-xl mb-2">Join a Group</h3>
              <p>Sign up or log in, then click to join and start attending events.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow text-center">
              <h3 className="font-semibold text-xl mb-2">Enjoy Activities</h3>
              <p>Meet like-minded people, learn new skills, and have fun together.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">About Hobby Hub</h2>
          <p className="max-w-3xl text-gray-700">
            Hobby Hub is a community-driven platform that connects people through shared interests. Whether you're into painting,
            photography, cooking, or any other hobby, you'll find a welcoming group to join and make friends along the way.
          </p>
        </div>
      </section>
    </div>
  )
}

export default Home 