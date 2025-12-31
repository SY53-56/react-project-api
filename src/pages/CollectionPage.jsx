import React from "react"
import { useDispatch, useSelector } from "react-redux"
import { removeData } from "../features/collectionSlice"

export default function CollectionPage() {
  const dispatch = useDispatch()
  const { collection } = useSelector((state) => state.collection)

  return (
    <div className="bg-gray-400 px-7 py-4 min-h-screen">
      <h1 className="text-3xl font-bold text-center border-b-2 pb-4">
        Collection of Saved Data
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 gap-7 mt-5 md:grid-cols-2 lg:grid-cols-3">
        {collection.map((item) => (
          <div
            key={item.id}
            className="relative overflow-hidden rounded-xl shadow-lg active:scale-105 bg-gray-800 group"
          >
            {/* PHOTO */}
            {item.mediaType === "photo" && item.urls && (
              <img
                src={item.urls.small}
                alt={item.alt_description || "photo"}
                className="w-full h-64 object-cover"
              />
            )}

            {/* VIDEO */}
            {item.mediaType === "video" && (
              <video
                src={item.video_files?.[0]?.link}
                controls
                className="w-full h-64 object-cover"
              />
            )}

            {/* GIF */}
            {item.mediaType === "gif" && (
              <img
                src={item.media_formats?.gif?.url}
                alt="gif"
                className="w-full h-64 object-cover"
              />
            )}

            {/* REMOVE BUTTON */}
            <button
              onClick={() => dispatch(removeData(item.id))}
              className="absolute top-3 right-2 text-black bg-gray-100  hover:bg-red-500 hover:text-white cursor-pointer px-2 py-1 rounded-lg
                         opacity-0 group-hover:opacity-100 transition-all duration-300"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
