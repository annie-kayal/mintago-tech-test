import React, { ReactElement } from "react";
import { useRetirementPlannerContext } from "@/contexts/RetirementPlannerContext/RetirementPlannerContext";
import { RetirementPlannerTotalAndAnnualSpend } from "./RetirementPlannerTotalAndAnnualSpend";

export const RetirementPlannerTotalsSummary = (): ReactElement => {
  const {
    estimatedPensionTotal,
    perAnnualIncome,
    numberOfYearsRetirementMustLast,
    retirementPlannerValues,
  } = useRetirementPlannerContext();

  const pensionPotDesiredTotal =
    numberOfYearsRetirementMustLast *
      retirementPlannerValues?.desiredAnnualIncome || 0;

  return (
    <div className="row-start-6 sm:row-start-2 col-start-1 py-4 px-6 border-2 border-gray-200 h-fit rounded-md flex justify-between">
      <RetirementPlannerTotalAndAnnualSpend
        title="What you have"
        total={0}
        annualSpend={0}
        legendColor="#F8A008"
      />

      <RetirementPlannerTotalAndAnnualSpend
        title="What you'll have"
        total={estimatedPensionTotal}
        annualSpend={perAnnualIncome}
        legendColor="#8CD10A"
      />

      <RetirementPlannerTotalAndAnnualSpend
        title="What you'll need"
        total={pensionPotDesiredTotal}
        annualSpend={retirementPlannerValues.desiredAnnualIncome}
        legendColor="#269EFF"
      />
    </div>
  );
};
