import React, { memo } from "react";
import { RetirementPlannerInput } from "@/components/RetirementPlannerInput";

export type TRetirementPlannerAnnualIncomeInput = {
  proposedAnnualRetirementIncome: string;
  setProposedAnnualRetirementIncome: (value: string) => void;
};

export const RetirementPlannerAnnualIncomeInput = memo(
  function RetirementPlannerAnnualIncomeInputComponent({
    proposedAnnualRetirementIncome,
    setProposedAnnualRetirementIncome,
  }: TRetirementPlannerAnnualIncomeInput) {
    return (
      <RetirementPlannerInput
        value={proposedAnnualRetirementIncome}
        onChange={(e) => {
          setProposedAnnualRetirementIncome(e.target.value);
        }}
        label="Annual Income"
        id="annualIncome"
      />
    );
  }
);
