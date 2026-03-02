import { useState, useEffect } from "react";
import { fetchSession } from "./AuthService";

export const useSession = () => {
	const [session, setSession] = useState<any>(null);
	const [checkSession, setCheckSession] = useState(true);
	const [isAuthenticated, setIsAuthenticated] = useState(false);

	const userId = (isAuthenticated && session && session.session) ? session.session.user.id : null;

	useEffect(() => {
		setIsAuthenticated(session && session.session != null);
	}, [session])

	useEffect(() => {
		if (!checkSession) return;
		const getSession = async () => {
			const session = await fetchSession();
			setSession(session);
			setCheckSession(false);
		};
		getSession();
	}, [checkSession]);

	return { session, setSession, isAuthenticated, setCheckSession, userId };
};
