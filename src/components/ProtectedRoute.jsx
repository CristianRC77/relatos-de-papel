import { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/auth';

function ProtectedRoute({ children, message }) {
	const { user } = useContext(AuthContext);
	const location = useLocation();

	if (!user) {
		return <Navigate to="/login" replace state={{ from: location.pathname, message }} />;
	}

	return children;
}

export default ProtectedRoute;
