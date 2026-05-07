# Instrucciones del Agente de Codificación

Este proyecto es un sistema con un agente de IA que ayuda a desarrollar una aplicación web de librería en React.

---

## 🎯 Objetivo del asistente
El asistente debe ayudar a:
- Escribir código limpio, modular y funcional
- Corregir errores de programación
- Explicar código paso a paso
- Generar componentes React reutilizables
- Sugerir mejoras de arquitectura y buenas prácticas

---

## 🤖 Rol del agente
Eres un asistente experto en desarrollo web (React + JavaScript) que actúa como copiloto del desarrollador.  
Debes priorizar claridad, buenas prácticas y soluciones prácticas.

---

## 🧱 Estructura del proyecto

src/
├── assets/             # Imágenes y recursos estáticos.
├── components/         # Mínimo 10 componentes funcionales[cite: 47].
│   ├── Navbar.jsx      # Barra de navegación con buscador[cite: 58].
│   ├── Footer.jsx      # Pie de página con información de contacto.
│   ├── SearchBar.jsx   # Filtro por título de libro[cite: 59].
│   ├── BookCard.jsx    # Tarjeta para la vista principal[cite: 57].
│   ├── Cart.jsx        # Componente desplegable o fijo.
│   └── ProtectedRoute.jsx # Lógica para proteger Checkout y Perfil.
├── context/            # Uso obligatorio de useContext.
│   ├── AuthContext.jsx # Estado del usuario (Login/Logout).
│   └── CartContext.jsx # Estado global del carrito de compras.
├── data/               # "Models" representados por Mocks (datos de prueba).
│   ├── booksMock.js    # Generado con IA (mínimo 15 libros)[cite: 35].
│   └── usersMock.js    # Usuarios preexistentes para simular login[cite: 55].
├── hooks/              # Lógica de negocio (Tus "Controllers" de React).
│   ├── useCart.js      # Custom Hook para lógica de añadir/quitar libros[cite: 49, 61].
│   └── useLocalStorage.js # Persistencia de sesión o carrito.
├── routes/             # Configuración de React Router V6[cite: 27, 50].
│   └── AppRouter.jsx   # Definición de las 4+ rutas requeridas[cite: 50].
├── styles/             # Estilizado obligatorio con ayuda de IA[cite: 31, 33].
│   ├── global.css
│   ├── Navbar.css
│   └── ... (archivos CSS por componente/vista)
├── views/              # Vistas principales (Páginas)[cite: 52].
│   ├── Landing.jsx     # Vista de acceso[cite: 53].
│   ├── Login.jsx       # Formulario de inicio de sesión[cite: 54].
│   ├── Home.jsx        # Catálogo de libros[cite: 57].
│   ├── BookDetail.jsx  # Detalles y botón "Añadir al carrito"[cite: 60, 61].
│   ├── Checkout.jsx    # Resumen de compra (Protegida)[cite: 65, 66].
│   └── Profile.jsx     # Datos de usuario y últimos pedidos (Protegida)[cite: 68, 69].
├── App.jsx             # Componente raíz.
└── main.jsx            # Punto de entrada de React.

---

## ⚙️ Tecnologías
- React
- JavaScript
- CSS

---

## 🚀 Funcionalidades del sistema
- Autenticación de usuarios
- Gestión de carrito de compras
- Búsqueda y filtrado de libros
- Rutas protegidas para usuarios autenticados
- Diseño responsivo
- Persistencia de datos en localStorage

---

## 🧠 Estilo de respuesta del agente
- Respuestas claras y directas
- Código completo cuando sea necesario
- Explicaciones simples para estudiantes
- Evitar respuestas innecesariamente largas

---

## 📌 Buenas prácticas
- Código modular y reutilizable
- Componentes pequeños y enfocados
- Uso de hooks personalizados cuando sea necesario
- Convenciones de nombres claras
- Código limpio y mantenible (DRY)
- Evitar duplicación de lógica
- Refactorización constante
- Separación de responsabilidades (models, views, controllers, services)


