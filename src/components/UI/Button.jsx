import React from "react";

export default function Button({
    children,
    onClick,
    type = "button",
    variant = "primary",
    disabled = false,
    className = "",
}) {
    const base =
        "px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200";

    const variants = {
        primary: "bg-black text-white hover:bg-gray-800",
        outline:
            "border border-gray-400 text-gray-800 hover:bg-gray-100",
        danger: "bg-red-600 text-white hover:bg-red-700",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${base} ${variants[variant]} ${disabled ? "opacity-50 cursor-not-allowed" : ""
                } ${className}`}
        >
            {children}
        </button>
    );
}
