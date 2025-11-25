import React from "react";

export default function Input({
    label,
    type = "text",
    value,
    onChange,
    placeholder = "",
    required = false,
    error = "",
}) {
    return (
        <div className="flex flex-col gap-1 w-full">
            {label && (
                <label className="text-sm font-medium text-gray-700">
                    {label} {required && <span className="text-red-500">*</span>}
                </label>
            )}

            <input
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`px-4 py-2 border rounded-lg text-sm outline-none transition
          ${error ? "border-red-500" : "border-gray-300 focus:border-black"}
        `}
            />

            {error && <p className="text-xs text-red-500">{error}</p>}
        </div>
    );
}
