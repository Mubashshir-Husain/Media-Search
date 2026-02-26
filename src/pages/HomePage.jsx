import React from 'react'
import SearchBar from '../components/SearchBar'
import Tabs from "../components/Tabs"
import ResultGrid from "../components/ResultGrid"
import { useSelector } from 'react-redux'

export default function HomePage() {

  const { query } = useSelector((store) => store.search)

  return (
    <div className='min-h-screen bg-gray-900 text-white'>

      <SearchBar />

      {query !== '' && (
        <section className='mx-auto px-6 py-8 space-y-6'>
          <Tabs />
          <ResultGrid />
        </section>
      )}

    </div>
  )
}
