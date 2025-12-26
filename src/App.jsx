import React from 'react'
import Home from './pages/Home'
import About from './pages/About'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import RootLayout from './route/RootLayout'
import Users from './components/Users'
import Userdetails from './components/Userdetails'
const App = () => {
  return (
    <div>
<BrowserRouter>
<Routes>
<Route path='/' element={<RootLayout/>}>

<Route path='/' element={<Home/>}/>
<Route path='/about' element={<About/>}/>
<Route path='/users' element={<Users/>}/>
<Route path='/users/:id' element={<Userdetails/>} />

</Route>

</Routes>

</BrowserRouter>

    </div>
  )
}

export default App