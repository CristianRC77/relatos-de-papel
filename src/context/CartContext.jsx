import { useState, useEffect, createContext } from 'react';

const CartContext = createContext();

function inicializarCarrito() {
    const carritoGuardado = localStorage.getItem('cartItems');
    if (carritoGuardado) {
        try {
            return JSON.parse(carritoGuardado);
        } catch (error) {
            console.error('Error al parsear el carrito guardado:', error);
            return [];
        }
    }
    return [];
}

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState(inicializarCarrito);
    
    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (book) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find((item) => item.id === book.id);

            if (existingItem) {
                return prevItems.map((item) =>
                    item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            } else {
                return [...prevItems, { ...book, quantity: 1 }];
            }
        });
    };

    const removeFromCart = (bookId) => {
        setCartItems((prevItems) => prevItems.filter((item) => item.id !== bookId));
    };

    const clearCart = () => {
        setCartItems([]);
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
}

export { CartContext };