import React, { memo } from "react";
import { RetirementPlannerInput } from "@/components/RetirementPlannerInput";

export type TRetirementPlannerAgeInput = {
  proposedRetirementAge: string;
  setProposedRetirementAge: (value: string) => void;
};

export const RetirementPlannerAgeInput = memo(
  function RetirementPlannerAgeInputComponent({
    proposedRetirementAge,
    setProposedRetirementAge,
  }: TRetirementPlannerAgeInput) {
    return (
      <RetirementPlannerInput
        value={proposedRetirementAge}
        onChange={(e) => {
          setProposedRetirementAge(e.target.value);
        }}
        label="Retirement age"
        id="retirementAge"
      />
    );
  }
);
