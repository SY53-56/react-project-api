import { useState } from "react"
import { useDispatch } from "react-redux"
import { setQuery } from "../features/searchSlice"
import { Link } from "react-router-dom"

export default function SearchBar() {
  const dispatch = useDispatch()
  const [text, setText] = useState("")

  const submitHandler = (e) => {
    e.preventDefault()
    dispatch(setQuery(text))
    setText("")
  }

  return (
    <div
      className="
        sticky top-0 z-50 w-full
        bg-gray-900/80 backdrop-blur-md
        border-b border-gray-700
      "
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6">
        {/* SEARCH FORM */}
        <form
          onSubmit={submitHandler}
          className="flex w-full gap-3"
        >
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
            type="text"
            placeholder="Search photos, videos..."
            className="flex-1 px-4 py-2 text-base rounded-full bg-gray-800 text-white outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="px-5 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 active:scale-95 transition-all"
          >
            Search
          </button>
        </form>

        {/* COLLECTION BUTTON */}
        <Link to="/collection" className="w-full lg:w-auto">
          <button className="w-full lg:w-auto px-5 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 active:scale-95 transition-all">
            Saved
          </button>
        </Link>
      </div>
    </div>
  )
}
