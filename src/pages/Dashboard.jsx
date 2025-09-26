import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { theme } = useTheme();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className={`dashboard ${theme}`}>
      <h2>Кабинет</h2>
      <button onClick={handleLogout} className="simple-btn">
        Выйти
      </button>
    </div>
  );
};

export default Dashboard;