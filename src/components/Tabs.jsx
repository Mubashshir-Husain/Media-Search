import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../redux/features/searchSlice'

export default function Tabs() {

    const tabs= ['photos','videos','gif']

    const dispatch = useDispatch()
    const activeTab = useSelector((state)=>state.search.activeTab)

  return (
    <div className='flex gap-10 p-5'>
      {tabs.map(function(elem,idx){
        return <button className={`${(activeTab==elem ? 'bg-blue-300':'bg-gray-400')} px-5 transition py-2 rounded-2xl text-black cursor-pointer active:scale-95`} 
        onClick={()=>{
            dispatch(setActiveTab(elem))
        }}
        key={idx}
        >
        {elem}
        </button>
      })}
     
    </div>
  )
}
