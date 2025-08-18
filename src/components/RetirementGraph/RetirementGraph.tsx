import React, { ReactElement } from "react";
import { Line } from "react-chartjs-2";
import { ageLabels } from "@/constants/retirementPlanner";

import { useRetirementPlannerContext } from "@/contexts/RetirementPlannerContext";

export const RetirementGraph = (): ReactElement => {
  const {
    penionPotProjectionBasedOnMonthlyContributions,
    projectedPensionPotContributionsForDesiredIncome,
    decliningPensionBasedOnRecommendedAnnualSpend,
    isGraphViewable,
  } = useRetirementPlannerContext();

  return (
    <>
      {isGraphViewable ? (
        <section className="row-start-4 md:row-start-1 border-2 rounded-sm border-gray-200">
          <Line
            data={{
              labels: ageLabels,
              datasets: [
                {
                  label: "Pension Contrbution",
                  data: penionPotProjectionBasedOnMonthlyContributions,
                  backgroundColor: "#8CD10A",
                },
                {
                  label: "Pension Spending",
                  data: decliningPensionBasedOnRecommendedAnnualSpend,
                  backgroundColor: "black",
                },
                {
                  label: "Projected Pension Pot",
                  data: projectedPensionPotContributionsForDesiredIncome,
                  backgroundColor: "#269EFF",
                },
              ],
            }}
            options={{ responsive: true }}
          />
        </section>
      ) : null}
    </>
  );
};
