import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { useNavigate } from 'react-router-dom';

const products = [
  { 
    id: 1, 
    name: 'EA FC 26', 
    price: 3500,
    image: 'https://coop-land.ru/uploads/posts/2025-07/thumbs/1752752617_1.jpg'
  },
  { 
    id: 2, 
    name: 'Grand Theft Auto 6', 
    price: 9999,
    image: 'https://i.ytimg.com/vi/EssO_M8dxaA/maxresdefault.jpg'
  },
  { 
    id: 3, 
    name: 'Прайм статус C52', 
    price: 1300,
    image: 'https://avatars.mds.yandex.net/i?id=9480f940c6a878a5cebf7da703f411ae433d9899-4507619-images-thumbs&n=13'
  },
  { 
    id: 4, 
    name: 'Battlefield 6', 
    price: 5000,
    image: 'https://avatars.mds.yandex.net/i?id=9a96e894ef86d098a8c45110fd4ffd9b96fd8f52-10766029-images-thumbs&n=13'
  },
  { 
    id: 5, 
    name: 'Spider-Man 2', 
    price: 3000,
    image: 'https://newcdn.igromania.ru/collections/5a8511d8-97c2-440e-ba74-0d50815d085d.webp'
  },
  { 
    id: 6, 
    name: 'Forza Horizon 5', 
    price: 4599,
    image: 'https://avatars.mds.yandex.net/i?id=f88322997f5e4a4cabc5c65388d1264fe7a38e27-16874194-images-thumbs&n=13'
  }
];

const ProductList = () => {
  const { addToCart, getItemQuantity } = useCart();
  const { isAuthenticated } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    if (!isAuthenticated) {
      navigate('/login', { 
        state: { from: '/products' } 
      });
      return;
    }
    
    addToCart(product);
  };

  return (
    <div className={`product-list ${theme}`}>
      <h2>Каталог игр</h2>
      
      {!isAuthenticated && (
        <div className="auth-warning">
          <p>Для добавления товаров в корзину необходимо войти в аккаунт</p>
        </div>
      )}
      
      <div className="products">
        {products.map(product => {
          const quantityInCart = getItemQuantity(product.id);
          
          return (
            <div key={product.id} className="product-card">
              <img 
                src={product.image} 
                alt={product.name}
                className="product-image"
              />
              <h3>{product.name}</h3>
              <p>{product.price.toLocaleString('ru-RU')} руб.</p>
              <button 
                onClick={() => handleAddToCart(product)}
                disabled={!isAuthenticated}
              >
                Добавить в корзину
              </button>
              {quantityInCart > 0 && (
                <div className="cart-indicator">
                  В корзине: {quantityInCart} шт.
                </div>
              )}
              {!isAuthenticated && (
                <div className="login-hint">
                  Нажмите для входа
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductList;