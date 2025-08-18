import React, { memo } from "react";
import { formatCurrency } from "@/helpers/formatCurrency";

export type TRetirementPlannerDesiredPensionPotText = {
  desiredAnnualIncome: number;
  monthlyEmployeeContributionForDesiredPensionPot: number;
};

export const RetirementPlannerDesiredPensionPotText = memo(
  function RetirementPlannerDesiredPensionPotTextComponent({
    desiredAnnualIncome,
    monthlyEmployeeContributionForDesiredPensionPot,
  }: TRetirementPlannerDesiredPensionPotText) {
    return (
      <p>
        In order to achieve your desired goal of{" "}
        {formatCurrency(desiredAnnualIncome)}, you&apos;ll need contribute{" "}
        {formatCurrency(monthlyEmployeeContributionForDesiredPensionPot)} per
        month into your pension
      </p>
    );
  }
);
