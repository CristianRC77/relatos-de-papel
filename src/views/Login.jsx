import { useContext, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import '../styles/global.css';
import { AuthContext } from '../context/auth';
import { users } from '../data/UserModel';

function Login() {
	const { user, login } = useContext(AuthContext);
	const navigate = useNavigate();
	const location = useLocation();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const infoMessage = location.state?.message || 'Accede con una de las cuentas de prueba para continuar.';
	const fromPath = location.state?.from || '/home';

	if (user) {
		return <Navigate to="/home" replace />;
	}

	const handleSubmit = (event) => {
		event.preventDefault();

		const matchedUser = users.find(
			(candidate) => candidate.email === email.trim() && candidate.password === password,
		);

		if (!matchedUser) {
			setError('Credenciales inválidas. Verifica tu correo y contraseña.');
			return;
		}

		login(matchedUser);
		navigate(fromPath, { replace: true });
	};

	return (
		<main className="container" style={{ minHeight: 'calc(100vh - 120px)' }}>
			<section className="login-card" aria-label="Iniciar sesión">
				<h1>Iniciar sesión</h1>
				<p>{infoMessage}</p>

				<form onSubmit={handleSubmit} className="login-form">
					<label>
						Correo electrónico
						<input
							type="email"
							value={email}
							onChange={(event) => setEmail(event.target.value)}
							placeholder="juan@example.com"
							autoComplete="email"
							required
						/>
					</label>

					<label>
						Contraseña
						<input
							type="password"
							value={password}
							onChange={(event) => setPassword(event.target.value)}
							placeholder="123456"
							autoComplete="current-password"
							required
						/>
					</label>

					{error ? <p className="login-form__error">{error}</p> : null}

					<button type="submit" className="login-form__button">
						Entrar
					</button>
				</form>
			</section>
		</main>
	);
}

export default Login;
