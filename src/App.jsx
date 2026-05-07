import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Footer from './components/Footer';
import AppRoutes from './routes/AppRoutes';

function App() {

  return (
    <AuthProvider>
      <CartProvider>
        <AppRoutes />
      </CartProvider>
      <Footer />
    </AuthProvider>
  );
}

export default App;
