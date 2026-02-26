import React from 'react'
import { Link } from 'react-router-dom'

export default function NavBar() {
  return (
    <div>
       {/* Header */}
      <header className='sticky top-0 z-20 border-b border-gray-800 bg-gray-950/90 backdrop-blur'>
        <div className='mx-auto flex max-w-7xl items-center justify-between px-6 py-4'>
          <Link to={'/'} className='text-xl font-bold tracking-wide'>
            Media <span className='text-indigo-500'>Search</span>
          </Link>

          <nav className='flex gap-6 text-sm font-medium'>
            <Link
              to='/'
              className='text-gray-300 transition hover:text-indigo-400'
            >
              Search
            </Link>
            <Link
              to='/collection'
              className='text-gray-300 transition hover:text-indigo-400'
            >
              Collection
            </Link>
          </nav>
        </div>
      </header>
    </div>
  )
}
