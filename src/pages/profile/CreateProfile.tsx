import { useState } from "react";
import type { IProfile } from "../../entity/Profile";
import { Input } from "../../components/input/Input";
import { useSession } from "../../service/auth/useSession";
import { ProfileService } from "../../service/profile/ProfileService";
import { useProfile } from "../../service/profile/ProfileContext";
import "./CreateProfile.scss";

export const CreateProfile = () => {
	const { userId } = useSession();
	const { setCheckProfile } = useProfile();

	const [profile, setProfile] = useState<IProfile>({
		id: userId,
		first_name: '',
		last_name: '',
		image_url: ''
	});

	const handleChange = (name: 'id' | 'first_name' | 'last_name' | 'image_url', value: string) => {
		setProfile((prevProfile) => ({ ...prevProfile, [name]: value }))
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		const { error } = await ProfileService.postProfile({ ...profile, id: userId });
		if (!error) {
			setCheckProfile(true);
		};
	};


	return (
		<div className="section vertical create-profile">
			<form>
				<div className="subsection vertical">
					<Input label="First Name" type="text" value={profile.first_name} onChange={(value) => handleChange('first_name', value)} />
					<Input label="Last Name" type="text" value={profile.last_name} onChange={(value) => handleChange('last_name', value)} />

					<div className="group">
						<button className="primary small" type="submit" onClick={handleSubmit}>Save</button>
					</div>
				</div>
			</form>
		</div>
	)
};