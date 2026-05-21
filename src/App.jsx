import { Route, Router, Routes } from 'react-router-dom'
import './App.css'
import HomeLayout from './Layout/HomeLayout'
import Homee from './Components/Homee/Homee'
import About from './Components/About/About'
import Services from './Components/Services/Services'
import Gallary from './Components/Gallary/Gallary'
import Contact from './Components/Contact/Contact'
function App() {
  return(
    <div>
         <Routes>
          <Route path='/' element={<HomeLayout/>} >
          <Route index element={<Homee/>}/>
          <Route path='about' element={<About/>}/>
          <Route path='services' element={<Services/>}/>
          <Route path='gallary' element={<Gallary/>}/>
          <Route path='contact' element={<Contact/>}/>

          </Route>
         </Routes>
    </div>
  )
}


export default App