import { createContext, use, useContext, useEffect, useState } from "react";
import { useSession } from "../auth/useSession";
import { ProfileService } from "./ProfileService";
import type { IProfile } from "../../entity/Profile";
import { useNavigate } from "react-router-dom";

export interface ProfileContextValue {
	profile: IProfile | null,
	setCheckProfile: React.Dispatch<React.SetStateAction<boolean>>
}

const ProfileContextDefaultValue: ProfileContextValue = { profile: null, setCheckProfile: () => { } };
const ProfileContext = createContext<ProfileContextValue>(ProfileContextDefaultValue);

export const ProfileProvider = ({ children }: React.PropsWithChildren) => {
	const [profile, setProfile] = useState<IProfile | null>(null);
	const { userId } = useSession();

	const [checkProfile, setCheckProfile] = useState(true);

	const fetchProfile = async () => {
		const { data, error } = await ProfileService.getProfileById(userId);
		if (error) return;
		if (data) {
			setProfile(data as IProfile);
		};
	}

	useEffect(() => {
		if (!userId) return;
		fetchProfile();
	}, [userId, checkProfile]);

	return (<ProfileContext.Provider value={{ profile, setCheckProfile }}>{children}</ProfileContext.Provider>)
};

export const useProfile = () => {
	const context = useContext(ProfileContext);
	if (context === undefined) {
		throw new Error('useProfileContext must be used within a ProfileProvider');
	}
	return context;
};