import { useNavigate } from "react-router-dom";
import "./HeroSection.scss";
export const HeroSection = () => {

	const navigate = useNavigate();

	const handleNavigateSignUp = () => navigate("/signup");

	return (
		<div className="hero section vertical">
			<h1>
				Company event coordination <span className="header-highlight">made seamless</span>
			</h1>
			<h4>Create events, manage sign-ups, and keep everyone informed effortlessly</h4>
			<div>
				<button className="primary" onClick={handleNavigateSignUp}>Get started</button>
			</div>
		</div>
	);
};
