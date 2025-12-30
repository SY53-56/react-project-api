import { useState } from "react"
import { useDispatch } from "react-redux"
import { setQuery } from "../features/searchSlice"
export default function SearchBar() {
  const dispatch = useDispatch()
  const [text, setText] = useState("")

  const submitHandler = (e) => {
    e.preventDefault()
    dispatch(setQuery(text))
    setText("")
  }

  return (
    <div className="sticky top-0 z-50 w-full bg-gray-900/80 backdrop-blur-md  border-b border-gray-700">
      <form
        onSubmit={submitHandler}
        className="flex items-center gap-4 max-w-5xl mx-auto py-6 px-1 lg:px-7"
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
          type="text"
          placeholder="Search photos, videos..."
          className="flex-1 px-4 py-3 text-lg rounded-full bg-gray-800 text-white outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 transition-all active:scale-95"
        >
          Search
        </button>
      </form>
    </div>
  )
}
