import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import CreateNewPage from './pages/createnewpage'

function App() {
 
  return (
    <>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/create-new-post" element={<CreateNewPage/>}/>
    </Routes>
    </>
  )
}

export default App
