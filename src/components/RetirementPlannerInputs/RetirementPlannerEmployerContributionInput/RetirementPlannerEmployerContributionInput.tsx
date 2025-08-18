import React, { memo } from "react";
import { RetirementPlannerInput } from "@/components/RetirementPlannerInput";

export type TRetirementPlannerEmployerContributionInput = {
  employerMonthlyContribution: string;
  setEmployerMonthlyContribition: (value: string) => void;
};

export const RetirementPlannerEmployerContributionInput = memo(
  function RetirementPlannerEmployerContributionInput({
    employerMonthlyContribution,
    setEmployerMonthlyContribition,
  }: TRetirementPlannerEmployerContributionInput) {
    return (
      <RetirementPlannerInput
        value={employerMonthlyContribution}
        onChange={(e) => {
          setEmployerMonthlyContribition(e.target.value);
        }}
        label="Employer Monthly Contribution (£)"
        id="employerMonthlyContribution"
      />
    );
  }
);
