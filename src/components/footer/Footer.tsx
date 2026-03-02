import "./Footer.scss";

export const Footer = () => {
	return (
		<footer className="footer section">
			<div className="group vertical">
				<div className="social group">
					<a href="https://www.facebook.com" target="_blank" rel="noreferrer">
						<img src="/facebook.svg" alt="facebook" />
					</a>
					<a href="https://www.instagram.com" target="_blank" rel="noreferrer">
						<img src="/instagram.svg" alt="instagram" />
					</a>
					<a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
						<img src="/linkedin.svg" alt="linkedin" />
					</a>
				</div>

				<p>All Rights Reserved &copy; 2026 Event</p>
			</div>

			<div className="footer-links group vertical">
				<a href="#key-benefits">Key benefits</a>
				<a href="#about-us">About us</a>
				<a href="#features">Features</a>
			</div>
		</footer>
	)
}
