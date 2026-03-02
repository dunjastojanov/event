import type { IProfile } from "../../entity/Profile";
import { api } from "../api/supabase-client";

export interface ProfileResponse {
	data: IProfile | null | IProfile[] | Partial<IProfile>;
	error: any;
}
const postProfile = async (profile: IProfile): Promise<ProfileResponse> => {
	const { data, error } = await api
		.from('profile')
		.insert(profile)
		.select()
		.single();

	return { data, error };
};

const getProfileById = async (id: string): Promise<ProfileResponse> => {
	const { data, error } = await api
		.from('profile')
		.select('*')
		.eq('id', id)
		.single();

	return { data, error };
};

const getAllProfiles = async (): Promise<ProfileResponse> => {
	const { data, error } = await api
		.from('profile')
		.select('*');

	return { data, error };
};

const updateProfile = async (
	id: string,
	updates: Partial<IProfile>
): Promise<ProfileResponse> => {
	const { data, error } = await api
		.from('profile')
		.update(updates)
		.eq('id', id)
		.select()
		.single();

	return { data, error };
};

const deleteProfile = async (id: string): Promise<ProfileResponse> => {
	const { data, error } = await api
		.from('profile')
		.delete()
		.eq('id', id)
		.select()
		.single();

	return { data, error };
};

export const ProfileService = { postProfile, getProfileById, getAllProfiles, updateProfile, deleteProfile };