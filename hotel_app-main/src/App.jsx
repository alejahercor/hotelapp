import Menu from  './components/Menu'
import Footer from './components/Footer'  
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import RoomsPage from './pages/RoomsPage'
import OursPage from './pages/OursPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'
import InfoRoomPage from './pages/InfoRoomPage'



function App() {
  return (
    <BrowserRouter>
        <Routes>
          <Route path="/" element={ <HomePage/> } />
          <Route path="/About" element={ <AboutPage/> } />
          <Route path="/Rooms" element={ <RoomsPage/> } />
          <Route path="/Rooms/:id" element={ <InfoRoomPage/> } />
          <Route path="/Ours" element={ <OursPage/> } />
          <Route path="/Contact" element={ <ContactPage/> } />
          <Route path="*" element={ <NotFoundPage/> } />
        </Routes>
    </BrowserRouter>

)}

export default App
