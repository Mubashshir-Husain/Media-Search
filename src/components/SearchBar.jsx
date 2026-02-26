import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'

export default function SearchBar() {

  const [text, setText] = useState('')
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(setQuery(text))
    setText('')
  }

  return (
    <div className='bg-gray-900 px-6 pt-10'>
      <form
        onSubmit={handleSubmit}
        className='mx-auto flex items-center gap-4 rounded-2xl bg-gray-800 p-4 shadow-lg'
      >
        <input
          type="text"
          required
          placeholder='Search something...'
          value={text}
          onChange={(e) => setText(e.target.value)}
          className='w-full rounded-xl bg-gray-900 px-5 py-3 text-gray-100 placeholder-gray-400 outline-none ring-1 ring-gray-700 transition-all duration-300 focus:ring-2 focus:ring-indigo-500'
        />

        <button
          className='rounded-xl bg-indigo-500 px-6 py-3 font-medium text-white shadow-md transition-all duration-300 hover:bg-indigo-600 hover:scale-105 active:scale-95'
        >
          Search
        </button>
      </form>
    </div>
  )
}
