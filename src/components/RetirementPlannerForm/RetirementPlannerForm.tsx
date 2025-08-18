import React, { ReactElement, useState } from "react";
import {
  RetirementPlannerAgeInput,
  RetirementPlannerAnnualIncomeInput,
  RetirementPlannerEmployeeContributionInput,
  RetirementPlannerEmployerContributionInput,
} from "@/components/RetirementPlannerInputs";
import { DEFAULT_RETIREMENT_AGE } from "@/constants/retirementPlanner";
import { useRetirementPlannerContext } from "@/contexts/RetirementPlannerContext/RetirementPlannerContext";

export const RetirementPlannerForm = (): ReactElement => {
  const [proposedRetirementAge, setProposedRetirementAge] = useState(
    DEFAULT_RETIREMENT_AGE
  );
  const [proposedAnnualRetirementIncome, setProposedAnnualRetirementIncome] =
    useState("0");
  const [employerMonthlyContribution, setEmployerMonthlyContribition] =
    useState("0");
  const [employeeMonthlyContribution, setEmployeeMonthlyContribution] =
    useState("0");

  const { setRetirementPlannerValues } = useRetirementPlannerContext();

  return (
    <form
      className="flex-column"
      onSubmit={(e) => {
        e.preventDefault();
        setRetirementPlannerValues({
          employeeMonthlyContribution: Number(employeeMonthlyContribution),
          employerMonthlyContribution: Number(employerMonthlyContribution),
          retirementAge: Number(proposedRetirementAge),
          desiredAnnualIncome: Number(proposedAnnualRetirementIncome),
        });
      }}
    >
      <RetirementPlannerAgeInput
        proposedRetirementAge={proposedRetirementAge}
        setProposedRetirementAge={setProposedRetirementAge}
      />

      <RetirementPlannerAnnualIncomeInput
        proposedAnnualRetirementIncome={proposedAnnualRetirementIncome}
        setProposedAnnualRetirementIncome={setProposedAnnualRetirementIncome}
      />

      <RetirementPlannerEmployerContributionInput
        employerMonthlyContribution={employerMonthlyContribution}
        setEmployerMonthlyContribition={setEmployerMonthlyContribition}
      />

      <RetirementPlannerEmployeeContributionInput
        setEmployeeMonthlyContribition={setEmployeeMonthlyContribution}
        employeeMonthlyContribution={employeeMonthlyContribution}
      />

      <button
        className="w-full bg-cyan-500 p-2 rounded-sm text-cyan-700"
        type="submit"
      >
        Save and see prediction
      </button>
    </form>
  );
};
