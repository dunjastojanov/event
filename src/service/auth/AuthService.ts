import { api } from "../api/supabase-client";
export const logIn = async ({ email, password }: { email: string; password: string }) => {
	const { error } = await api.auth.signInWithPassword({
		email,
		password
	});

	if (error) {
		return { error };
	}
}

export const logOut = async () => {
	const { error } = await api.auth.signOut();

	if (error) {
		return { error };
	}
}

export const signUp = async ({ email, password }: { email: string; password: string }) => {
	const { error } = await api.auth.signUp({
		email,
		password
	});

	if (error) {
		return { error };
	}
}

export const fetchSession = async () => {
	const currentSession = await api.auth.getSession();
	return currentSession.data;
};

