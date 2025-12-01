import React, { useState } from 'react'
import Button from './Button'
import { Menu, X } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  const navLinks = ['Home', 'Services', 'Experience', 'Projects', 'About', 'FAQs']

  return (
    <nav className="relative bg-yellow-500 md:bg-purple-500 lg:bg-green-500 text-white border-b border-transparent">
      <div className="flex justify-between items-center px-8 py-4">
        <a href="/" className="font-bold text-lg">guy-lxix</a>

        
        <ul className="hidden md:flex gap-4 font-medium">
          {navLinks.map((link) => (
            <li key={link} className="cursor-pointer hover:opacity-80">
              {link}
            </li>
          ))}
        </ul>
        <Button Name='Contact' style='hidden md:flex bg-gray-500 text-white px-4 py-1 rounded-sm' />

       
        <button
          onClick={toggleMenu}
          className="md:hidden flex items-center justify-center"
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <X size={28} />
          ) : (
            <Menu size={28} />
          )}
        </button>
      </div>

      
      {isOpen && (
        <div className="md:hidden bg-yellow-600 border-t border-yellow-700">
          <ul className="flex flex-col gap-3 px-8 py-4 font-medium">
            {navLinks.map((link) => (
              <li
                key={link}
                className="cursor-pointer hover:opacity-80 pb-2 border-b border-yellow-500 last:border-b-0"
                onClick={() => setIsOpen(false)}
              >
                {link}
              </li>
            ))}
          </ul>
          <div className="px-8 pb-4">
            <Button Name='Contact' style='w-full bg-gray-500 text-white px-4 py-2 rounded-sm text-center' />
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar