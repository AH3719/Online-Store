import { BrowserRouter, Routes, Route} from 'react-router-dom'
import './App.css';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Catalog from './pages/Catalog';
import Home from './pages/Home'
import About from './pages/About'
// Import all of Bootstrap’s CSS
// import "bootstrap/scss/bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      
      <main className='text-center'>
        <Routes>
          <Route path="/" element={<Home/>}></Route>
          <Route path="/about" element={<About/>}></Route>
          <Route path="/catalog" element={<Catalog/>}></Route>
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  )
}
export default App
