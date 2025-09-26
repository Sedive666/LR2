import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

const Login = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { theme } = useTheme();

  const from = location.state?.from || '/products';

  const handleLogin = async () => {
    setIsLoading(true);
    login();
    setIsLoading(false);
    navigate(from, { replace: true });
  };

  if (isAuthenticated) {
    return (
      <div className={`login ${theme}`}>
        <h2>Вы уже вошли</h2>
        <button onClick={() => navigate('/products')} className="simple-btn">
          Вернуться к товарам
        </button>
      </div>
    );
  }

  return (
    <div className={`login ${theme}`}>
      <h2>Вход</h2>
      <button 
        onClick={handleLogin} 
        disabled={isLoading}
        className="simple-btn"
      >
        {isLoading ? '...' : 'Войти'}
      </button>
    </div>
  );
};

export default Login;