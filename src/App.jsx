


import { Route, Routes } from 'react-router'
import './App.css'
import Home from "./pages/Home"
import CollectionPages from "./pages/CollectionPage"

function App() {


  return (
    <>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/collection' element={<CollectionPages/>} />
     </Routes>

    </>
  )
}


export default App
