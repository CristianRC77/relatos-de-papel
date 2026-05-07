import '../styles/navbar.css';
import logo from '../assets/logo.png';
import { useContext, useState } from 'react';
import { AuthContext } from '../context/auth';
import { useCartContext } from '../hooks/useCartContext';

function Navbar() {
// autenticación
const { user, logout } = useContext(AuthContext);

// Obtener carrito
const { cartItems } = useCartContext();

// Menú responsive
const [open, setOpen] = useState(false);

const contadorCarrito = cartItems.length > 0 ? (
    <span className="navbar__badge">{cartItems.length}</span>
) : null;

const iconoInicio= (<svg className="navbar__icon" viewBox="0 0 24 24" fill="currentColor">
    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
</svg>);
const iconolibros = (<svg className="navbar__icon" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 16H6V4h12v14zM8 6h8v2H8V6zm0 4h8v2H8v-2z" />
</svg>);
const iconoContacto = (<svg className="navbar__icon" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
</svg>);
const iconoCarrito = (<svg className="navbar__icon" viewBox="0 0 24 24" fill="currentColor">
    <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
</svg>); 
const iconoPerfil = (<svg className="navbar__icon" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
</svg>);
const iconoSalir = (<svg className="navbar__icon" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" />
</svg>);
const inicioSesionIcono = (<svg className="navbar__icon" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
</svg>);



const iconoBuscador = (<svg className="navbar__search-icon" viewBox="0 0 24 24" fill="currentColor">
    <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zM10 14c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" />
</svg>);

return (
    <nav className={`navbar ${open ? 'navbar--open' : ''}`} aria-label="Navegación principal">
    {/* Logo y buscador */}
    <div className="navbar__brand">
        <img src={logo} alt="Logo" className="navbar__logo" />

        <div className="navbar__search">
        {iconoBuscador}
        <input type="text" className="navbar__search-input" placeholder="Buscar libros..." />
        <button type="submit" className="navbar__search-button">
            Buscar
        </button>
        </div>
    </div>

    {/* Botón hamburguesa (solo se ve en móvil por CSS) */}
    <button
        className="navbar__burger"
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="menu-navegacion"
    >
        ☰
    </button>

    {/* Menú con UL/LI */}
    <div id="menu-navegacion" className="navbar__menu">
        <ul className="navbar__list" onClick={() => setOpen(false)}>
        <li className="navbar__item">
            <a href="/" title="Inicio" className="navbar__link">
            {iconoInicio}
            <span className="navbar__label">Inicio</span>
            </a>
        </li>

        <li className="navbar__item">
            <a href="/home" title="Libros" className="navbar__link">
            {iconolibros}
            <span className="navbar__label">Libros</span>
            </a>
        </li>

        <li className="navbar__item">
            <a href="#contacto" title="Contacto" className="navbar__link">
            {iconoContacto}
            <span className="navbar__label">Contacto</span>
            </a>
        </li>

        {/* Carrito */}
        <li className="navbar__item">
            <a href="/checkout" title="Carrito (Compra)" className="navbar__link" style={{ position: 'relative' }}>
            {iconoCarrito}
            {contadorCarrito}
            <span className="navbar__label">Compra</span>
            </a>
        </li>

        {/* Verifica el usuario */}
        {user ? (
            <>
            <li className="navbar__item">
                <a href="/profile" title="Perfil" className="navbar__link">
                {iconoPerfil}
                <span className="navbar__label">Perfil</span>
                </a>
            </li>

            <li className="navbar__item">
                <button
                className="navbar__link"
                type="button"
                onClick={logout}
                title="Cerrar Sesión"
                >
                {iconoSalir}
                <span className="navbar__label">Salir</span>
                </button>
            </li>
            </>
        ) : (
            <li className="navbar__item">
            <a href="/login" title="Iniciar Sesión" className="navbar__link">
                {inicioSesionIcono}
                <span className="navbar__label">Entrar</span>
            </a>
            </li>
        )}
        </ul>
    </div>
    </nav>
);
}

export default Navbar;