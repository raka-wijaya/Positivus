import './App.css'
import Navbar from './components/Navbar';
import Home from './pages/Home';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NotFoundPage from './components/NotFound';
import Footer from './components/Footer';

function App() {

  return (
    <BrowserRouter basename='/Positivus'>
    <Navbar />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='*' element={<NotFoundPage />} />
    </Routes>
    <Footer />
    </BrowserRouter>
  )
}

export default App
