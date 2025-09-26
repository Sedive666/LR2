import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { CartProvider } from './contexts/CartContext';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Header';
import Products from './pages/Products';
import CartPage from './pages/CartPage';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import './App.css';

function ThemeWrapper({ children }) {
  const { theme } = useTheme();
  
  return (
    <div className={`app ${theme}`}>
      {children}
    </div>
  );
}

function AppContent() {
  const { theme } = useTheme();
  
  return (
    <ThemeWrapper>
      <Header />
      <main className={theme}>
        <Routes>
          <Route path="/" element={<Navigate to="/products" replace />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>
    </ThemeWrapper>
  );
}

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <CartProvider>
          <Router>
            <AppContent />
          </Router>
        </CartProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;