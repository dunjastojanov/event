import { Link } from "react-router-dom";
import { EmailPasswordForm } from "../../components/email-password-form/EmailPasswordForm";
import { useAuth } from "../../service/auth/useAuth";
import "./SignUp.scss";

export const SignUp = () => {
	const { signup } = useAuth();

	const handleSubmit = async (email: string, password: string) => {
		signup({ email, password });
	};

	return (
		<div className="signup section vertical">
			<EmailPasswordForm onSubmit={handleSubmit} buttonText="Sign Up" />
			<p className="login-link">
				Already have an account? <Link to="/login">Log In</Link>
			</p>
		</div>
	);
};

export default SignUp;

