
import Header from './components/Header'
import Contactos from './pages/Contactos'
import Footer from './components/Footer'
import Error404 from './pages/Error404'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'



const App = () => {
  return (
    <BrowserRouter>
      <div className='app'>
        <Header/>
        <Routes>

          <Route path='/contactos' element={<Contactos/>}/>
          <Route path='/home' element={<Home/>}/>
          <Route path='/error404' element={<Error404/>}/>
          
          
         
        </Routes>
        <Footer/>
       
       
      </div>
    </BrowserRouter>


  )
}

export default App