import React from "react";

export default function Toggle({ label, checked, onChange }) {
    return (
        <div className="flex items-center gap-3">
            <div
                onClick={() => onChange(!checked)}
                className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition
        ${checked ? "bg-black" : "bg-gray-300"}`}
            >
                <div
                    className={`bg-white w-5 h-5 rounded-full shadow-md transform transition
          ${checked ? "translate-x-6" : "translate-x-0"}`}
                ></div>
            </div>

            {label && <span className="text-sm">{label}</span>}
        </div>
    );
}
