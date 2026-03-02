import "./Input.scss";

export interface InputProps {
	label: string;
	type: "text" | "email" | "password";
	value: string;
	onChange: (value: string) => void;
}

export const Input = ({ label, type, value, onChange }: InputProps) => {
	return (
		<label>
			{label}
			<input type={type} value={value} onChange={(e) => { onChange(e.target.value); }} />
		</label>
	);
};