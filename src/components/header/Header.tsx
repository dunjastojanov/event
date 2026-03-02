import { NavLink } from 'react-router-dom';
import { useSessionContext } from '../../service/auth/SessionContext';
import { useAuth } from '../../service/auth/useAuth';
import './Header.scss';

export const Header = () => {
	const { setSession, isAuthenticated } = useSessionContext();

	const { logout, error } = useAuth();

	const handleLogout = async () => {
		await logout();
		if (!error) {
			setSession(null);
		}
	};

	return (
		<header>
			<div className="logo">
				<img src={"/logo-for-primary.svg"} alt="logo" />
			</div>
			<nav className="nav">

				{(!isAuthenticated) && <>
					<NavLink to="/" end>Home</NavLink>
					<a href="#key-benefits">Key benefits</a>
					<a href="#about-us">Our mission</a>
					<a href="#features">Features</a>
					<NavLink className="login-button" to="/login">Login</NavLink>
				</>}

				{isAuthenticated && <button className='logout-button' onClick={handleLogout}>Log out</button>}

			</nav>
		</header>
	);
};
