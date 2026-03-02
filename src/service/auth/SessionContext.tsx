import { createContext, useContext } from "react";
import { useSession } from "./useSession";

export interface SessionContextValue {
	session: any;
	setSession: (session: any) => void;
	isAuthenticated: boolean;
	setCheckSession: (checkSession: boolean) => void;
	userId: string | null;
}

const sessionContextDefaultValue = {
	session: null,
	setSession: () => { },
	isAuthenticated: false,
	setCheckSession: () => { },
	userId: null
}

const SessionContext = createContext<SessionContextValue>(sessionContextDefaultValue);

export const SessionProvider = ({ children }: React.PropsWithChildren) => {
	const { session, setSession, isAuthenticated, setCheckSession, userId } = useSession();

	return (
		<SessionContext.Provider value={{ session, setSession, isAuthenticated, setCheckSession, userId }}>
			{children}
		</SessionContext.Provider>
	);
}

export const useSessionContext = () => {
	const context = useContext(SessionContext);
	if (context === undefined) {
		throw new Error('useSessionContext must be used within a SessionProvider');
	}
	return context;
};


