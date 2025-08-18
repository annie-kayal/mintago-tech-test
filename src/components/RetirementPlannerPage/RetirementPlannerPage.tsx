import React, { ReactElement } from "react";
import { RetirementPlannerSection } from "@/components/RetirementPlannerSection";
import { RetirementGraph } from "@/components/RetirementGraph";
import { RetirementPlannerTotalsSummary } from "@/components/RetirementPlannerTotalsSummary";
import { RetirementPlannerSummary } from "@/components/RetirementPlannerSummary";

export const RetirementPlannerPage = (): ReactElement => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-8 grid-rows-3">
      <RetirementPlannerSection />

      <RetirementGraph />

      <RetirementPlannerTotalsSummary />

      <RetirementPlannerSummary />
    </section>
  );
};
