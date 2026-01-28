
import { Route, Routes } from 'react-router-dom'
import './App.css'
import { Home } from './Home'
import { Foods } from './Foods'

function App() {


  return (
    <>
  <Routes>
    <Route path={'/'} element={<Home />}/>
    <Route path={'/foodsbycategory/:categId'} element={<Foods />}/>
    <Route path={'/foodsbysearch/:searchedWord'} element={<Foods />}/>
  </Routes>

    </>
  )
}

export default App
