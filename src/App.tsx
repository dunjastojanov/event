import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './styles/App.scss'
import { Home } from './pages/home/Home'
import { LogIn } from './pages/login/LogIn'
import { SignUp } from './pages/signup/SignUp'
import { Header } from './components/header/Header'
import { Footer } from './components/footer/Footer'
import { SessionProvider } from './service/auth/SessionContext'
import { Events } from './pages/events/Events'
import { PrivateRoute } from './components/routes/PrivateRoute'
import { PublicRoute } from './components/routes/PublicRoute'
import { ProfileProvider } from './service/profile/ProfileContext'
import { CreateProfile } from './pages/profile/CreateProfile'

function App() {
	return (
		<SessionProvider>
			<ProfileProvider>
				<BrowserRouter>
					<Header />
					<Routes>
						<Route path="/" element={<PublicRoute><Home /></PublicRoute>} />
						<Route path="/login" element={<PublicRoute><LogIn /></PublicRoute>} />
						<Route path="/signup" element={<PublicRoute><SignUp /></PublicRoute>} />

						<Route path="/events" element={<PrivateRoute><Events /></PrivateRoute>} />
						<Route path="/profile/create" element={<PrivateRoute><CreateProfile /></PrivateRoute>} />
					</Routes>
					<Footer />
				</BrowserRouter>
			</ProfileProvider>
		</SessionProvider>
	)
}

export default App