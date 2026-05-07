import { useContext } from 'react';
import '../styles/global.css';
import Navbar from '../components/Navbar';
import { CartContext } from '../context/CartContext';

function Checkout() {
	const { cartItems, clearCart } = useContext(CartContext);
	const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
	const totalPrice = cartItems.reduce((sum, item) => sum + Number(item.precio || item.price || 0) * item.quantity, 0);

	return (
		<>
			<Navbar />
			<main className="container checkout-page">
				<section className="login-card">
					<h1>Checkout</h1>
					<p>
						Revisa tu carrito antes de continuar con el pago. Tienes {totalItems} libro(s) en
						este pedido.
					</p>

					{cartItems.length === 0 ? (
						<p>No hay productos en el carrito todavía.</p>
					) : (
						<div style={{ display: 'grid', gap: '16px', marginBottom: '20px' }}>
							{cartItems.map((item) => (
								<article
									key={item.id}
									style={{
										display: 'grid',
										gridTemplateColumns: '96px 1fr',
										gap: '16px',
										padding: '16px',
										border: '1px solid var(--border)',
										borderRadius: 'var(--radius-sm)',
										background: 'rgba(255, 255, 255, 0.55)'
									}}
								>
									<img
										src={item.imagen}
										alt={item.titulo || item.title || item.nombre}
										style={{ width: '96px', height: '128px', objectFit: 'cover', borderRadius: '10px' }}
									/>
									<div style={{ display: 'grid', gap: '8px' }}>
										<div>
											<h2 style={{ margin: '0 0 4px', fontSize: '1.1rem' }}>
												{item.titulo || item.title || item.nombre}
											</h2>
											<p style={{ margin: 0, color: 'var(--muted)' }}>por {item.autor || item.author}</p>
										</div>
										<p style={{ margin: 0 }}>{item.descripcion || item.description}</p>
										<div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', color: 'var(--ink)' }}>
											<span><strong>Precio:</strong> ${Number(item.precio || item.price || 0).toFixed(2)}</span>
											<span><strong>Cantidad:</strong> {item.quantity}</span>
											<span><strong>Subtotal:</strong> ${(Number(item.precio || item.price || 0) * item.quantity).toFixed(2)}</span>
										</div>
									</div>
								</article>
							))}
						</div>
					)}

					<p><strong>Total a pagar:</strong> ${totalPrice.toFixed(2)}</p>
					<div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
						<button type="button" className="login-form__button">
							Pagar ahora
						</button>
						<button type="button" className="login-form__button" onClick={clearCart}>
							Vaciar carrito
						</button>
					</div>
				</section>
			</main>
		</>
	);
}

export default Checkout;
