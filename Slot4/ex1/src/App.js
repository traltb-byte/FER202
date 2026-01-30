import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from './components/Footer';
import HeroCarousel from './components/HeroCarousel';
import { Container, Nav } from 'react-bootstrap';
import PizzaList from './pages/PizzaList';
import NavBarSearch from './components/NavBarSearch';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
  <Router>
    <>
    {/* Cấu hình Routes */}
   
    <NavBarSearch />
    <HeroCarousel />
    <Routes>
      <Route path="/" element={<PizzaList />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
   
    {/* Footer */}
 
      <Footer myProfile={{
        avatar: '/images/ltb.jpg',
        name: 'Tra LTB',
        email: 'traltb@fe.edu.vn'
      }} />
    </>
    </Router>
  );
}

export default App;
