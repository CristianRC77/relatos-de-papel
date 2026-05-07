import { useCartContext } from '../hooks/useCartContext';
import '../styles/bookCard.css';

function BookCard({ book }) { // Recibe el libro como props
  const { addToCart } = useCartContext();
  const id = book.id; // Obtener el ID del libro desde las props
  const imagen= book.imagen; // Obtener la imagen del libro desde las props
  const titulo= book.titulo; // Obtener el título del libro desde las props
  const autor= book.autor; // Obtener el autor del libro desde las props
  const descripcion= book.descripcion; // Obtener la descripción del libro desde las props
  const precio= book.precio; // Obtener el precio del libro desde las props
  //const { clearCart } = useContext(CartContext);
  return (
    <div className="book-card">
      {/* Portada del libro Imagenes */}
      <div className="book-image">
        <img src={imagen} alt={titulo} />
        <div className="book-overlay"> 
          <button 
            className="btn-add-cart"
            onClick={() => addToCart(book)} // Agregar el libro al carrito al hacer clic
          >
            Añadir al Carrito
          </button>
        </div>
      </div>

      {/* Información del libro */}
      <div className="book-info">
        <h3 className="book-title">{titulo}</h3>
        <p className="book-author">por {autor}</p>
        <p className="book-description">{descripcion}</p>
        <div className="book-footer">
          <span className="book-price">${precio}</span>
          <a href={`/book/${id}`} className="btn-details">
            Ver Detalles
          </a>
        </div>
      </div>
      
    </div>
  );
}

export default BookCard;
