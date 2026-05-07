import { useContext } from 'react';
import '../styles/global.css';
import Navbar from '../components/Navbar';
import { AuthContext } from '../context/auth';

function Profile() {
	const { user } = useContext(AuthContext);

	return (
		<>
			<Navbar />
			<main className="container">
				<section className="login-card">
					<h1>Perfil</h1>
					<p>Datos de la cuenta activa.</p>
					<p><strong>Nombre:</strong> {user?.nombre}</p>
					<p><strong>Correo:</strong> {user?.email}</p>
				</section>
			</main>
		</>
	);
}

export default Profile;
