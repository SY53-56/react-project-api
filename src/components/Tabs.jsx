import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../features/searchSlice'
export default function Tabs() {
  const tabs = ["photo", "video", "gif"]
  const dispatch = useDispatch()
  const { activeTab } = useSelector((state) => state.search)

  return (
    <div className="flex justify-center gap-6 py-8">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => dispatch(setActiveTab(tab))}
          className={`px-6 py-2 rounded-full cursor-pointer uppercase text-sm tracking-wide transition-all duration-300
            ${
              activeTab === tab
                ? "bg-blue-600 text-white shadow-lg scale-105"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}
