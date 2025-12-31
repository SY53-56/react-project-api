import React, { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { setResult, setLoading, setError } from "../features/searchSlice"
import { fetchGif, fetchPhotos, fetchVideo } from "../api/mediaApi"
import { storeData } from "../features/collectionSlice"

export default function Result() {
  const { result, activeTab, query, loading } = useSelector(
    (state) => state.search
  )
  const { collection } = useSelector((state) => state.collection)

  const dispatch = useDispatch()

  useEffect(() => {
    if (!query) return

    const loadMedia = async () => {
      try {
        dispatch(setLoading())
        let data = []

        if (activeTab === "photo") data = await fetchPhotos(query)
        else if (activeTab === "video") data = await fetchVideo(query)
        else if (activeTab === "gif") data = await fetchGif(query)

        dispatch(setResult(data))
      } catch (err) {
        dispatch(setError(err.message))
      }
    }

    loadMedia()
  }, [query, activeTab, dispatch])

  const saveItem = (item) => {
    dispatch(storeData({ ...item,
          mediaType: activeTab
  }))
  }

  const isSaved = (id) => {
    return collection.some((item) => item.id === id)
  }

  if (loading)
    return <p className="text-center text-lg mt-10">Loading...</p>

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4 pb-16">
      {result.map((item) => (
        <div
          key={item.id}
          className="relative overflow-hidden rounded-xl shadow-lg bg-gray-800 group"
        >
          {/* PHOTO */}
          {activeTab === "photo" && (
            <img
              src={item.urls.small}
              alt={item.alt_description || "photo"}
              className="w-full h-64 object-cover"
            />
          )}

          {/* VIDEO */}
          {activeTab === "video" && (
            <video
              src={item.video_files?.[0]?.link}
              controls
              className="w-full h-64 object-cover"
            />
          )}

          {/* GIF */}
          {activeTab === "gif" && (
            <img
              src={item.media_formats?.gif?.url}
              alt="gif"
              className="w-full h-64 object-cover"
            />
          )}

          {/* SAVE BUTTON */}
          <button
            disabled={isSaved(item.id)}
            onClick={() => saveItem(item)}
            className={`absolute top-3 right-3 px-3 py-1 rounded-md text-white
              transition-all duration-300
              ${
                isSaved(item.id)
                  ? "bg-green-600 cursor-not-allowed"
                  : "bg-black/60 hover:bg-blue-600 cursor-pointer"
              }
              opacity-0 group-hover:opacity-100`}
          >
            {isSaved(item.id) ? "Saved" : "Save"}
          </button>
        </div>
      ))}
    </div>
  )
}
