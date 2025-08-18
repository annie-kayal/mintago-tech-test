import React, { ReactElement } from "react";
import { formatCurrency } from "@/helpers/formatCurrency";
import { useRetirementPlannerContext } from "@/contexts/RetirementPlannerContext/RetirementPlannerContext";

export const RetirementPlannerContributionSummary = (): ReactElement => {
  const { totalMonthlyPensionContribution, annualPensionContrbution } =
    useRetirementPlannerContext();

  return (
    <section className="mt-8">
      <h3 className="text-xl font-medium text-gray-700">
        Contribution Summary
      </h3>
      <div className="grid gap-2 mt-3">
        <p>Total Monthly Contrbution: </p>
        <p className="col-start-2 justify-self-end">
          {formatCurrency(totalMonthlyPensionContribution)}
        </p>
        <p>Total Annual Contribution: </p>
        <p className="col-start-2 justify-self-end">
          {formatCurrency(annualPensionContrbution)}
        </p>
      </div>
    </section>
  );
};
