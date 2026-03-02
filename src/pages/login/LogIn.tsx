import { Link } from 'react-router-dom';
import { EmailPasswordForm } from '../../components/email-password-form/EmailPasswordForm';
import { useAuth } from '../../service/auth/useAuth';
import './LogIn.scss';
import { useSessionContext } from '../../service/auth/SessionContext';

export const LogIn = () => {
	const { login, error } = useAuth();
	const { setCheckSession } = useSessionContext();

	const handleSubmit = async (email: string, password: string) => {
		await login({ email, password });
		if (!error) {
			setCheckSession(true);
		}
	};

	return (
		<div className="login section vertical">
			<EmailPasswordForm onSubmit={handleSubmit} buttonText="Log In" />
			<p className="signup-link">
				Don't have an account? <Link to="/signup">Sign up</Link>
			</p>

		</div>
	);
};

export default LogIn;

