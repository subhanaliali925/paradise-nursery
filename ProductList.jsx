import { useDispatch, useSelector } from 'react-redux';
import { addToCart, selectCartItems } from '../redux/CartSlice';
import { plantCategories } from '../data/plants';

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);

  const isInCart = (id) => cartItems.some((item) => item.id === id);

  return (
    <section className="product-list">
      <h2>Our Plants</h2>

      {plantCategories.map((group) => (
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
                  disabled={isInCart(plant.id)}
                  onClick={() => dispatch(addToCart(plant))}
                >
                  {isInCart(plant.id) ? 'Added to Cart' : 'Add to Cart'}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
