import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useSessionContext } from "../../service/auth/SessionContext";

interface Props {
	children: ReactNode;
}

export const PublicRoute = ({ children }: Props) => {
	const { isAuthenticated } = useSessionContext();

	if (isAuthenticated) {
		return <Navigate to="/events" replace />;
	}

	return children;
};