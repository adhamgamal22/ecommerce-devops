import { useState, useEffect } from 'react';

import Header from './components/Header';
import Home from './components/Home';
import Cart from './components/Cart';
import Success from './components/Success';
import Cancel from './components/Cancel';
import Login from './components/Login';
import Register from './components/Register';

import './App.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));

  // Add product to cart
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  // Remove product from cart
  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  };

  // Update product quantity
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  // Get total quantity of products
  const getTotalItems = () => {
    return cartItems.reduce(
      (total, item) => total + item.quantity,
      0
    );
  };

  // Cart handlers
  const handleCartClick = () => {
    setShowCart(true);
  };

  const handleCloseCart = () => {
    setShowCart(false);
  };

  // Navigate to Login
  const handleLoginClick = () => {
    setShowCart(false);
    setCurrentPage('login');
    window.history.pushState({}, '', '/login');
  };

  // Navigate to Register
  const handleRegisterClick = () => {
    setShowCart(false);
    setCurrentPage('register');
    window.history.pushState({}, '', '/register');
  };

  // Navigate from Register to Login
  const handleGoToLogin = () => {
    setShowCart(false);
    setCurrentPage('login');
    window.history.pushState({}, '', '/login');
  };

  // Return to Home
  const handleBackToHome = () => {
    setShowCart(false);
    setCurrentPage('home');
    window.history.pushState({}, '', '/');
  };

  // Handle successful login
  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setCurrentPage('home');
    window.history.pushState({}, '', '/');
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setCartItems([]);
    setShowCart(false);
    setCurrentPage('home');
    window.history.pushState({}, '', '/');
  };

  // Detect page from URL
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;

      if (path === '/success') {
        setCurrentPage('success');
      } else if (path === '/cancel') {
        setCurrentPage('cancel');
      } else if (path === '/login') {
        setCurrentPage('login');
      } else if (path === '/register') {
        setCurrentPage('register');
      } else {
        setCurrentPage('home');
      }

      setShowCart(false);
    };

    handlePopState();

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Render current page
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'success':
        return <Success onBackToHome={handleBackToHome} />;

      case 'cancel':
        return <Cancel onBackToHome={handleBackToHome} />;

      case 'login':
        return (
          <Login
            onBackToHome={handleBackToHome}
            onLoginSuccess={handleLoginSuccess}
            onGoToRegister={handleRegisterClick}
          />
        );

      case 'register':
        return (
          <Register
            onBackToHome={handleBackToHome}
            onGoToLogin={handleGoToLogin}
          />
        );

      default:
        return <Home onAddToCart={addToCart} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        cartItems={getTotalItems()}
        onCartClick={handleCartClick}
        onLoginClick={handleLoginClick}
        onRegisterClick={handleRegisterClick}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
      />

      <main>{renderCurrentPage()}</main>

      {showCart && (
        <Cart
          cartItems={cartItems}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
          onClose={handleCloseCart}
        />
      )}
    </div>
  );
}

export default App;
