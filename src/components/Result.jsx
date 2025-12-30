import React, { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { setResult, setLoading, setError } from "../features/searchSlice"
import { fetchGif, fetchPhotos, fetchVideo } from "../api/mediaApi"

export default function Result() {
  const { result, activeTab, query, loading } = useSelector(
    (state) => state.search
  )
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

  if (loading)
    return <p className="text-center text-lg mt-10">Loading...</p>

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4 pb-16">
      {result.map((item) => {
        if (activeTab === "photo") {
          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-xl shadow-lg bg-gray-800 hover:scale-105 transition-all"
            >
              <img
                src={item.urls.small}
                alt={item.alt_description || "photo"}
                className="w-full h-64 object-cover"
              />
            </div>
          )
        } else if (activeTab === "video") {
          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-xl shadow-lg bg-gray-800"
            >
              <video
                src={item.video_files?.[0]?.link}
                controls
                className="w-full h-64 object-cover"
              />
            </div>
          )
        } else if (activeTab === "gif") {
          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-xl shadow-lg bg-gray-800 hover:scale-105 transition-all"
            >
              <img
                src={item.media_formats?.gif?.url}
                alt="gif"
                className="w-full h-64 object-cover"
              />
            </div>
          )
        } else return null
      })}
    </div>
  )
}
