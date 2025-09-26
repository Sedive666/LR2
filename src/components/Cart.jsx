import { useCart } from '../contexts/CartContext';
import { useTheme } from '../contexts/ThemeContext';

const Cart = () => {
  const { cart, removeFromCart, getTotalPrice } = useCart();
  const { theme } = useTheme();

  return (
    <div className={`cart ${theme}`}>
      <h2>Корзина</h2>
      {cart.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <span>{item.name} x {item.quantity}</span>
              <span>{item.price * item.quantity} руб.</span>
              <button onClick={() => removeFromCart(item.id)}>❌</button>
            </div>
          ))}
          <h3>Итого: {getTotalPrice()} руб.</h3>
        </>
      )}
    </div>
  );
};

export default Cart;