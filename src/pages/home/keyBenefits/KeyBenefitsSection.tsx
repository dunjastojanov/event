import { SectionHeader } from "../../../components/sectionHeader/SectionHeader";
import { BulletCard } from "./bulletCard/BulletCard";
import "./KeyBenefisSection.scss";

export const KeyBenefitsSection = () => {
	return (
		<div className="bullets section vertical">
			<SectionHeader id="key-benefits" headerText="Key Benefits" color="light" />

			<div className="subsection benefits">
				<BulletCard iconUrl="/calendar.svg" title="Smart Scheduling" />
				<BulletCard iconUrl="/select.svg" title="Flexible Voting" />
				<BulletCard iconUrl="/notification.svg" title="Instant Notifications" />
			</div>
		</div>
	);
};
