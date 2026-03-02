import { useState } from "react";
import "./EmailPasswordForm.scss";
import { Input } from "../input/Input";

export const EmailPasswordForm = ({ onSubmit, buttonText }: { onSubmit: (email: string, password: string) => void; buttonText: string; }) => {

	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		onSubmit(email, password);
	};

	return (<form className="email-password-form" onSubmit={handleSubmit}>
		<div className="subsection vertical">

			<Input label="Email" type="email" value={email} onChange={setEmail} />
			<Input label="Password" type="password" value={password} onChange={setPassword} />

			<div className="group">
				<button className="primary small" type="submit">{buttonText}</button>
			</div>
		</div>
	</form>);
};


