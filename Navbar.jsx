import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectTotalQuantity } from '../redux/CartSlice';

export default function Navbar() {
  const totalItems = useSelector(selectTotalQuantity);

  return (
    <nav className="navbar">
      <Link to="/" className="brand">Paradise Nursery</Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Plants</Link>
        <Link to="/cart" className="cart-icon" aria-label="Cart">
          🛒 <span className="cart-count">{totalItems}</span>
        </Link>
      </div>
    </nav>
  );
}
