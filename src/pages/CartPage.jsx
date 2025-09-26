import { useAuth } from '../contexts/AuthContext';
import Cart from '../components/Cart';

const CartPage = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div>
        <div className="not-authorized">
          <h2>Доступ запрещен</h2>
          <p>Для просмотра корзины необходимо войти в систему</p>
          <p>Перейдите на страницу товаров и попробуйте добавить товар в корзину</p>
        </div>
      </div>
    );
  }

  return <Cart />;
};

export default CartPage;