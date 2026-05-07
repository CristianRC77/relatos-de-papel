import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/auth';
import Home from '../views/Home';
import Login from '../views/Login';
import Checkout from '../views/Checkout';
import Profile from '../views/Profile';
import ProtectedRoute from '../components/ProtectedRoute';

function AppRoutes() {
	const { user } = useContext(AuthContext);

	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/home" element={<Home />} />
				<Route
					path="/login"
					element={user ? <Navigate to="/home" replace /> : <Login />}
				/>
				<Route
					path="/checkout"
					element={
						<ProtectedRoute message="Debes iniciar sesión para continuar con el pago.">
							<Checkout />
						</ProtectedRoute>
					}
				/>
				<Route
					path="/profile"
					element={
						<ProtectedRoute message="Debes iniciar sesión para ver tu perfil.">
							<Profile />
						</ProtectedRoute>
					}
				/>
				<Route path="*" element={<Navigate to="/home" replace />} />
			</Routes>
		</BrowserRouter>
	);
}

export default AppRoutes;
