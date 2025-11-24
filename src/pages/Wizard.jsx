import React, { useState } from "react";

import Sidebar from "../components/Sidebar/Sidebar";
import Step1Basic from "../components/Steps/Step1Basic/Step1Basic";
import Step2Rewards from "../components/Steps/Step2Rewards/Step2Rewards";
import Step3Backer from "../components/Steps/Step3Backer/Step3Backer";
import StepNavigation from "../components/Navigation/StepNavigation";

import { useWizard } from "../context/WizardContext";
import { validateStep1, validateStep2, validateStep3 } from "../utils/validation";

/** ----------------------------------------------------------
 * Wizard Component
 * Controls step navigation, validation, and step UI rendering.
 ----------------------------------------------------------- */
export default function Wizard({ onSubmit }) {
  const [step, setStep] = useState(1);
  const { state } = useWizard();

  /** ------------------ Step Validators ------------------ */
  const validators = [
    () => validateStep1(state),
    () => validateStep2(state),
    () => validateStep3(state),
  ];

  /** ------------------ Step Change Permission ------------------ */
  const canGoTo = (targetStep) => {
    // Allow backwards navigation always
    if (targetStep <= step) return true;

    // Validate all steps in between before allowing forward navigation
    for (let i = 1; i < targetStep; i++) {
      const errors = validators[i - 1]();
      if (Object.keys(errors).length > 0) return false;
    }

    return true;
  };

  /** ------------------ Render Step Content ------------------ */
  const renderStep = () => {
    switch (step) {
      case 1:
        return <Step1Basic />;
      case 2:
        return <Step2Rewards />;
      case 3:
        return <Step3Backer />;
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* ------------------ Sidebar ------------------ */}
      <Sidebar
        currentStep={step}
        setStep={(next) => canGoTo(next) && setStep(next)}
        stepValidity={validators}
      />

      {/* ------------------ Main Content ------------------ */}
      <main className="flex-1 p-6">
        <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow-md border">

          {/* Step Content */}
          {renderStep()}

          {/* Navigation Buttons */}
          <StepNavigation
            step={step}
            setStep={setStep}
            validators={validators}
            onSubmit={onSubmit}
          />
        </div>
      </main>

    </div>
  );
}
