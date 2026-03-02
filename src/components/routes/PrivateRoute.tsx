import { Navigate, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { useSessionContext } from "../../service/auth/SessionContext";
import { useProfile } from "../../service/profile/ProfileContext";

interface Props {
	children: ReactNode;
}

export const PrivateRoute = ({ children }: Props) => {
	const { isAuthenticated } = useSessionContext();
	const { profile } = useProfile();
	const location = useLocation();

	if (!isAuthenticated) {
		return <Navigate to="/" replace />;
	}

	if (isAuthenticated && profile && location.pathname === '/profile/create') {
		return <Navigate to="/events" replace />;
	}

	if (isAuthenticated && !profile) {
		if (!(location.pathname === '/profile/create')) {
			return <Navigate to="/profile/create" replace />
		}
	}

	return children;
};