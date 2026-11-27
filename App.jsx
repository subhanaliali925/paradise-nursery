import { Link, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import AboutUs from './components/AboutUs';
import ProductList from './components/ProductList';
import CartPage from './components/CartItem';

// Landing page with the company name and a "Get Started" button.
function LandingPage() {
  return (
    <>
      <section className="hero">
        <h1>Paradise Nursery</h1>
        <p>Bring the beauty of plants into your everyday life.</p>
        <Link to="/products" className="get-started">Get Started</Link>
      </section>
      <AboutUs />
    </>
  );
}

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </main>
    </div>
  );
}
