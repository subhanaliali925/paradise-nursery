import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
  selectCartItems,
  selectTotalAmount,
} from '../redux/CartSlice';

// One row in the cart: thumbnail, name, unit price, quantity controls, subtotal, delete.
export function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <img src={item.thumbnail} alt={item.name} />
      <div className="cart-item-info">
        <h4>{item.name}</h4>
        <p>Unit price: ${item.price.toFixed(2)}</p>
        <div className="quantity-controls">
          <button type="button" onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
          <span aria-label="quantity">{item.quantity}</span>
          <button type="button" onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
        </div>
      </div>
      <div className="cart-item-total">
        <p>Total: ${(item.price * item.quantity).toFixed(2)}</p>
        <button
          type="button"
          className="delete-btn"
          onClick={() => dispatch(removeFromCart(item.id))}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

// The Shopping Cart page.
export default function CartPage() {
  const items = useSelector(selectCartItems);
  const totalAmount = useSelector(selectTotalAmount);
  const [message, setMessage] = useState('');

  const navbar = (
    <nav className="navbar">
      <Link to="/" className="brand">Paradise Nursery</Link>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">Plants</Link></li>
        <li>
          <Link to="/cart" className="cart-icon" aria-label="Shopping cart">
            🛒 <span className="cart-count">{items.reduce((sum, i) => sum + i.quantity, 0)}</span>
          </Link>
        </li>
      </ul>
    </nav>
  );

  if (items.length === 0) {
    return (
      <>
      {navbar}
      <section className="cart-page">
        <h2>Your Shopping Cart</h2>
        <p>Your cart is empty.</p>
        <Link to="/products" className="link-button">Continue Shopping</Link>
      </section>
      </>
    );
  }

  return (
    <>
    {navbar}
    <section className="cart-page">
      <h2>Your Shopping Cart</h2>

      {items.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}

      <div className="cart-summary">
        <h3>Total Cart Amount: ${totalAmount.toFixed(2)}</h3>
        <div className="cart-actions">
          <Link to="/products" className="link-button">Continue Shopping</Link>
          <button type="button" onClick={() => setMessage('Checkout: Coming Soon!')}>
            Checkout
          </button>
        </div>
        {message && <p className="coming-soon">{message}</p>}
      </div>
    </section>
    </>
  );
}
