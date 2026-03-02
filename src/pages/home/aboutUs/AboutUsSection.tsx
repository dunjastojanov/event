import { SectionHeader } from "../../../components/sectionHeader/SectionHeader";
import "./AboutUsSection.scss";

export const AboutUsSection = () => {
	return (
		<div>
			<div className="section vertical">
				<SectionHeader id="about-us" headerText="Our Mission" />
			</div>

			<div className="subsection vertical about-us-subsection">
				<div className="company-event-images">
					<img src="/company-event/company-event-1.jpg" alt="company event" />
				</div>


				<div className="section vertical about-us-text">
					<div className="group vertical">
						<h3>We’re building a smarter way to coordinate company events.</h3>
					</div>

					<div className="group">
						<p>
							Our platform combines scheduling, voting, communication, and notifications
							into one seamless workflow—so teams can focus on connecting instead of
							managing logistics.
						</p>
						<p>
							In remote-first teams, even simple gatherings require structure and clarity.
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};