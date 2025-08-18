import React, { ReactElement } from "react";
import { useRetirementPlannerContext } from "@/contexts/RetirementPlannerContext/RetirementPlannerContext";
import { RetirementPlannerAnnualIncomeText } from "./RetirementPlannerAnnualIncomeText";
import { RetirementPlannerDesiredPensionPotText } from "./RetirementPlannerDesiredPensionPotText";

export const RetirementPlannerSummary = (): ReactElement => {
  const {
    perAnnualIncome,
    retirementPlannerValues,
    monthlyEmployeeContributionForDesiredPensionPot,
  } = useRetirementPlannerContext();

  const shouldRenderSummary =
    !!perAnnualIncome &&
    !!retirementPlannerValues.desiredAnnualIncome &&
    !!monthlyEmployeeContributionForDesiredPensionPot;

  if (!shouldRenderSummary) {
    return <></>;
  }

  return (
    <div className="self-end row-start-7 sm:row-start-3 col-start-1 px-4 border-2 border-gray-200 h-fit rounded-md">
      <h5 className="uppercase">Your Retirement Summary</h5>

      <RetirementPlannerAnnualIncomeText
        retirementAge={retirementPlannerValues.retirementAge}
        perAnnualIncome={perAnnualIncome}
      />

      <RetirementPlannerDesiredPensionPotText
        monthlyEmployeeContributionForDesiredPensionPot={
          monthlyEmployeeContributionForDesiredPensionPot
        }
        desiredAnnualIncome={retirementPlannerValues.desiredAnnualIncome}
      />
    </div>
  );
};
