import type { LucideIcon } from "lucide-react";

type ButtonProps = {
    text: string;
    variant?: "primary" | "white";
    icon?: LucideIcon;
    iconPosition?: "left" | "right";
    onClick?: () => void;
    className?: string;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
};

export default function Button({
    text,
    variant = "primary",
    icon: Icon,
    iconPosition = "right",
    onClick,
    className = "",
    type = "button",
    disabled = false,
}: ButtonProps) {
    const variantStyle = {
        primary: "btn-primary",
        white: "btn-white",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`btn ${variantStyle[variant]} ${className}`.trim()}
        >
            {Icon && iconPosition === "left" && <Icon size={18} />}
            <span>{text}</span>
            {Icon && iconPosition === "right" && <Icon size={18} />}
        </button>
    );
}
