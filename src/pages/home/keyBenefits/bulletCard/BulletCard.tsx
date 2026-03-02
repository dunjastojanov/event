import "./BulletCard.scss";

export const BulletCard = ({ iconUrl, title }: { iconUrl: string; title: string; }) => {
	return <div className="card group vertical center">
		<img src={iconUrl} alt={title} />
		<h4>{title}</h4>
	</div>;
};
