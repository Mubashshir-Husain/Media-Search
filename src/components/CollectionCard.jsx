import React from 'react'
import { useDispatch } from 'react-redux'
import { removeCollection, removeToast } from '../redux/features/collectinSlice'

export default function CollectionCard({item}) {

    const dispatch = useDispatch()

    const removeFromCollection = (item) => {
        dispatch(removeCollection(item.id))
        dispatch(removeToast())
    }

  return (
    <div className='relative w-72 h-72 overflow-hidden rounded-2xl bg-gray-100 shadow-lg group transition-transform duration-300 hover:scale-[1.02]'>

      <a target='_blank' href={item.url} className='block h-full w-full'>
        {item.type === 'photo' && (
          <img
            className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-110'
            src={item.src}
            alt=''
          />
        )}

        {item.type === 'video' && (
          <video
            className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-110'
            autoPlay
            loop
            muted
            src={item.src}
          />
        )}

        {item.type === 'gif' && (
          <img
            className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-110'
            src={item.src}
            alt=''
          />
        )}
      </a>

      {/* Overlay */}
      <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>

      {/* Bottom Content */}
      <div className='absolute bottom-0 left-0 w-full flex items-center justify-between p-4 text-white z-10'>
        <h2 className='text-base font-semibold capitalize line-clamp-1'>
          {item.title}
        </h2>

        <button
          onClick={() => 
          removeFromCollection(item)
          }
          className='rounded-full bg-indigo-500 px-4 py-1.5 text-sm font-medium shadow-md transition-all duration-300 hover:bg-indigo-600 cursor-pointer hover:scale-105 active:scale-95'
        >
          Remove
        </button>
      </div>
    </div>
  )
}
