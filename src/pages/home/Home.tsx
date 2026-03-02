import { AboutUsSection } from "./aboutUs/AboutUsSection";
// import { FeaturesSection } from "./features/FeaturesSection";
import { HeroSection } from "./hero/HeroSection";
import "./Home.scss";
import { KeyBenefitsSection } from "./keyBenefits/KeyBenefitsSection";


export const Home = () => {
	return <>
		<HeroSection />
		<KeyBenefitsSection />
		<AboutUsSection />
		{/* <FeaturesSection /> */}
	</>;
};



