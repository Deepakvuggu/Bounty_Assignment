import React from "react";
import { CheckCircle, Circle, Lock } from "lucide-react";

export default function Sidebar({ currentStep, setStep, stepValidity }) {
  const steps = ["Basics", "Rewards", "Backer"];

  // Helper: Check if validator returns NO errors
  const isStepValid = (validatorFn) =>
    validatorFn && Object.keys(validatorFn()).length === 0;

  return (
    <aside className="w-60 bg-white border-r px-5 py-6 hidden md:block">
      <h2 className="text-lg font-semibold mb-6 text-gray-800 tracking-wide">
        Bounty Steps
      </h2>

      <nav className="space-y-3">
        {steps.map((label, index) => {
          const stepNumber = index + 1;

          const allowed =
            index === 0 || isStepValid(stepValidity[index - 1]);

          const completed = isStepValid(stepValidity[index]);

          const active = currentStep === stepNumber;

          // Icon Logic
          const renderIcon = () => {
            if (active) return <Circle className="w-4 h-4 text-sky-600" />;
            if (completed) return <CheckCircle className="w-4 h-4 text-green-600" />;
            if (allowed) return <Circle className="w-4 h-4 text-gray-400" />;
            return <Lock className="w-4 h-4" />;
          };

          return (
            <button
              key={label}
              disabled={!allowed}
              onClick={() => allowed && setStep(stepNumber)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all
                ${active
                  ? "border-sky-500 bg-sky-50 text-sky-700 shadow-sm"
                  : allowed
                    ? "border-transparent hover:bg-gray-100 text-gray-700"
                    : "border-transparent text-gray-400 cursor-not-allowed opacity-50"
                }
              `}
            >
              {/* Icon */}
              <div>{renderIcon()}</div>

              {/* Text */}
              <div className="flex flex-col text-left">
                <span className="text-xs text-gray-500">Step {stepNumber}</span>
                <span
                  className={`text-sm font-medium ${active ? "text-sky-700" : ""
                    }`}
                >
                  {label}
                </span>
              </div>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
