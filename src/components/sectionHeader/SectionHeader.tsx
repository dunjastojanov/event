import { useEffect } from "react";
import "./SectionHeader.scss";

export interface SectionHeaderProps {
	color?: 'light' | 'dark';
	headerText: string;
	id: string;
}

export const SectionHeader = ({
	headerText,
	id,
	color = 'dark',
}: SectionHeaderProps) => {

	useEffect(() => {
		const section = document.querySelector(`.section-header.${id}`);

		if (section) {
			const observer = new IntersectionObserver(
				([entry]) => {
					if (entry.isIntersecting) {
						section.classList.add("in-view");
					} else {
						section.classList.remove("in-view");
					}
				},
				{ threshold: 0.4 }
			);

			observer.observe(section)
			return () => observer.disconnect();
		};
	}, []);

	return (
		<div id={id} className={`subsection vertical section-header ${id}`}>
			<h2 className={`center ${color}`}>{headerText}</h2>
			<div className="underline group vertical center">
				<div className="underline-bar primary" />
				<div className={`underline-bar ${color}`} />
			</div>
		</div>
	);
};
