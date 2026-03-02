import { useState } from "react";
import { logIn, logOut, signUp } from "./AuthService";

export const useAuth = () => {
	const [error, setError] = useState<any>("");

	const login = async ({ email, password }: { email: string; password: string }) => {
		const response = await logIn({ email, password });
		if (response?.error) {
			setError(response.error.message);
		}
	};

	const logout = async () => {
		const response = await logOut();
		if (response?.error) {
			setError(response.error);
		}
	};

	const signup = async ({ email, password }: { email: string; password: string }) => {
		const response = await signUp({ email, password });
		if (response?.error) {
			setError(response.error.message);
		}
	};

	return { error, login, logout, signup };
};