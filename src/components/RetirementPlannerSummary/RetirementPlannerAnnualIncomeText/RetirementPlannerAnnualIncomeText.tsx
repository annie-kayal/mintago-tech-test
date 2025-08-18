import React, { memo } from "react";
import { formatCurrency } from "@/helpers/formatCurrency";
import { ASSUMED_USER_LIVE_TILL } from "@/constants/retirementPlanner";

export type TRetirementPlannerAnnualIncomeText = {
  perAnnualIncome: number;
  retirementAge: number;
};

export const RetirementPlannerAnnualIncomeText = memo(
  function RetirementPlannerAnnualIncomeTextComponent({
    perAnnualIncome,
    retirementAge,
  }: TRetirementPlannerAnnualIncomeText) {
    return (
      <p className="my-4">
        You could have {formatCurrency(perAnnualIncome)} per year from{" "}
        {retirementAge} to until the age of {ASSUMED_USER_LIVE_TILL}.
      </p>
    );
  }
);
