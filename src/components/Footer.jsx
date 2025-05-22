import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebookF, faTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons'
import hobbyHubLogo from '../assets/hobby-hub-logo.png'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <img src={hobbyHubLogo} alt="HobbyHub" className="h-12 mb-4" />
          <p className="text-sm">HobbyHub connects enthusiasts around the world through shared hobbies. Join, create, and explore your passions.</p>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">Explore</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><a href="/groups" className="hover:text-white">All Groups</a></li>
            <li><a href="/createGroup" className="hover:text-white">Create Group</a></li>
            <li><a href="/myGroups" className="hover:text-white">My Groups</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">Legal</h3>
          <ul className="space-y-2">
            <li><a href="/terms" className="hover:text-white">Terms & Conditions</a></li>
            <li><a href="/privacy" className="hover:text-white">Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>
          <p className="text-sm mb-2">support@hobbyhub.com</p>
          <div className="flex space-x-4">
            <a href="https://www.facebook.com/" className="hover:text-white"><FontAwesomeIcon icon={faFacebookF} /></a>
            <a href="https://www.x.com/" className="hover:text-white"><FontAwesomeIcon icon={faTwitter} /></a>
            <a href="https://www.instagram.com/" className="hover:text-white"><FontAwesomeIcon icon={faInstagram} /></a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-8 border-t border-gray-700 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} HobbyHub. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
