

import { useSelector } from 'react-redux'
import './App.css'
import Result from './components/Result'
import SearchBar from './components/SearchBar'
import Tabs from './components/Tabs'
import { fetchGif } from './api/mediaApi'


function App() {
  const { query } = useSelector((state) => state.search)

  return (
    <>
      <SearchBar />

      <div
        className={`min-h-screen bg-gray-900 text-white ${
          !query ? "flex items-center justify-center" : ""
        }`}
      >
        <div className="w-full">
          <Tabs />
          <Result />
        </div>
      
      </div>
    </>
  )
}


export default App
