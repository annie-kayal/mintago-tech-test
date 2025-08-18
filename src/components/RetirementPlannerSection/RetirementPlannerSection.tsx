import React, { ReactElement } from "react";
import { RetirementPlannerContributionSummary } from "@/components/RetirementPlannerContributionSummary";
import { RetirementPlannerForm } from "@/components/RetirementPlannerForm";

export const RetirementPlannerSection = (): ReactElement => {
  return (
    <section className="col-start-1 row-start-1 sm:col-start-2 border-3 border-sky-50 rounded-sm p-4 h-fit-content row-span-3">
      <h2 className="uppercase">Design Your Retirement</h2>
      <RetirementPlannerForm />

      <RetirementPlannerContributionSummary />
    </section>
  );
};
