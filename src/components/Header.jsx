import { NavLink } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  const { theme } = useTheme();
  const { isAuthenticated } = useAuth();

  return (
    <header className={`header ${theme}`}>
      <h1>ZADROT</h1>
      <nav>
        <NavLink to="/products">Товары</NavLink>
        <NavLink to="/cart">Корзина</NavLink>
        {isAuthenticated ? (
          <NavLink to="/dashboard">Кабинет</NavLink>
        ) : (
          <NavLink to="/login">Войти</NavLink>
        )}
      </nav>
      <ThemeToggle />
    </header>
  );
};

export default Header;