import React, { memo } from "react";
import { RetirementPlannerInput } from "@/components/RetirementPlannerInput";

export type TRetirementPlannerEmployeeContributionInput = {
  employeeMonthlyContribution: string;
  setEmployeeMonthlyContribition: (value: string) => void;
};

export const RetirementPlannerEmployeeContributionInput = memo(
  function RetirementPlannerEmployeeContributionInputComponent({
    employeeMonthlyContribution,
    setEmployeeMonthlyContribition,
  }: TRetirementPlannerEmployeeContributionInput) {
    return (
      <RetirementPlannerInput
        value={employeeMonthlyContribution}
        onChange={(e) => {
          setEmployeeMonthlyContribition(e.target.value);
        }}
        label="Employee Monthly Contribution (£)"
        id="employeeMonthlyContribution"
      />
    );
  }
);
