import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CollectionCard from '../components/CollectionCard'
import { clearCollection } from '../redux/features/collectinSlice'

export default function CollectionPage() {
  
  const collection = useSelector(state => state.collection.items)
  const dispatch = useDispatch()

  const clearAll = () =>{
    dispatch(clearCollection())
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      
      {/* Header */}
      <div className="flex justify-between items-center px-10 py-6 border-b border-gray-800">
        <h2 className="text-2xl font-semibold tracking-wide">
          {collection.length > 0 ? 'Your Collection' : 'Collection Is Empty'}
        </h2>

        {collection.length > 0 && (
          <button
            onClick={clearAll}
            className="px-4 py-2 text-sm font-medium rounded-md
                       bg-red-600/90 hover:bg-red-700
                       transition duration-200 active:scale-95"
          >
            Clear Collection
          </button>
        )}
      </div>

      {/* Collection Grid */}
      <div className="flex flex-wrap gap-6 px-10 py-8">
        {collection.map((item, idx) => (
          <div
            key={idx}
            className="transition-transform duration-300 hover:scale-[1.03]"
          >
            <CollectionCard item={item} />
          </div>
        ))}
      </div>

    </div>
  )
}
