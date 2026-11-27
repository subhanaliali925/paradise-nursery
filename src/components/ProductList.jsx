import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, selectCartItems, selectTotalQuantity } from '../redux/CartSlice';

// Plant data: three categories, six unique plants each. Every plant has a thumbnail, name and price.
const thumb = (name) => `https://placehold.co/300x300/e8f5e9/2e7d32?text=${encodeURIComponent(name)}`;

const plantsArray = [
  {
    category: 'Indoor Plants',
    plants: [
      { id: 'i1', name: 'Snake Plant', price: 12, thumbnail: thumb('Snake Plant') },
      { id: 'i2', name: 'Pothos', price: 9, thumbnail: thumb('Pothos') },
      { id: 'i3', name: 'ZZ Plant', price: 15, thumbnail: thumb('ZZ Plant') },
      { id: 'i4', name: 'Peace Lily', price: 14, thumbnail: thumb('Peace Lily') },
      { id: 'i5', name: 'Fiddle Leaf Fig', price: 25, thumbnail: thumb('Fiddle Leaf Fig') },
      { id: 'i6', name: 'Monstera', price: 22, thumbnail: thumb('Monstera') },
    ],
  },
  {
    category: 'Succulents',
    plants: [
      { id: 's1', name: 'Aloe Vera', price: 8, thumbnail: thumb('Aloe Vera') },
      { id: 's2', name: 'Echeveria', price: 6, thumbnail: thumb('Echeveria') },
      { id: 's3', name: 'Jade Plant', price: 10, thumbnail: thumb('Jade Plant') },
      { id: 's4', name: 'String of Pearls', price: 11, thumbnail: thumb('String of Pearls') },
      { id: 's5', name: 'Haworthia', price: 7, thumbnail: thumb('Haworthia') },
      { id: 's6', name: 'Christmas Cactus', price: 13, thumbnail: thumb('Christmas Cactus') },
    ],
  },
  {
    category: 'Flowering Plants',
    plants: [
      { id: 'f1', name: 'Anthurium', price: 18, thumbnail: thumb('Anthurium') },
      { id: 'f2', name: 'Orchid', price: 20, thumbnail: thumb('Orchid') },
      { id: 'f3', name: 'African Violet', price: 9, thumbnail: thumb('African Violet') },
      { id: 'f4', name: 'Geranium', price: 8, thumbnail: thumb('Geranium') },
      { id: 'f5', name: 'Hibiscus', price: 16, thumbnail: thumb('Hibiscus') },
      { id: 'f6', name: 'Bromeliad', price: 17, thumbnail: thumb('Bromeliad') },
    ],
  },
];

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const totalQuantity = useSelector(selectTotalQuantity);
  const [addedToCart, setAddedToCart] = useState({});

  const isInCart = (id) => cartItems.some((item) => item.id === id);

  const handleAddToCart = (plant) => {
    dispatch(addToCart(plant));
    setAddedToCart((prev) => ({ ...prev, [plant.name]: true }));
  };

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="brand">Paradise Nursery</Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/products">Plants</Link></li>
          <li>
            <Link to="/cart" className="cart-icon" aria-label="Shopping cart">
              🛒 <span className="cart-count">{totalQuantity}</span>
            </Link>
          </li>
        </ul>
      </nav>

      <section className="product-list">
        <h2>Our Plants</h2>

        {plantsArray.map((group) => (
          <div key={group.category} className="category">
            <h3>{group.category}</h3>
            <div className="plant-grid">
              {group.plants.map((plant) => (
                <div key={plant.id} className="plant-card">
                  <img src={plant.thumbnail} alt={plant.name} />
                  <h4>{plant.name}</h4>
                  <p className="price">${plant.price.toFixed(2)}</p>
                  <button
                    type="button"
                    disabled={addedToCart[plant.name] || isInCart(plant.id)}
                    onClick={() => handleAddToCart(plant)}
                  >
                    {addedToCart[plant.name] || isInCart(plant.id) ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
