import React from "react";
import { render, screen } from "@testing-library/react";

import {
  TRetirementPlannerContext,
  useRetirementPlannerContext,
} from "@/contexts/RetirementPlannerContext";
import { RetirementPlannerTotalsSummary } from "./RetirementPlannerTotalsSummary";

jest.mock(
  "@/components/RetirementPlannerTotalsSummary/RetirementPlannerTotalAndAnnualSpend",
  () => ({
    RetirementPlannerTotalAndAnnualSpend: () => (
      <div>Retirement Planner Total And Annual Spend</div>
    ),
  })
);

jest.mock("@/contexts/RetirementPlannerContext/RetirementPlannerContext");
const mockUseRetirementPlannerContext =
  useRetirementPlannerContext as jest.Mock<Partial<TRetirementPlannerContext>>;

const setup = () => {
  mockUseRetirementPlannerContext.mockReturnValue({
    estimatedPensionTotal: 100000,
    perAnnualIncome: 10000,
    numberOfYearsRetirementMustLast: 15,
    retirementPlannerValues: {
      retirementAge: 65,
      desiredAnnualIncome: 120000,
      employeeMonthlyContribution: 32,
      employerMonthlyContribution: 76,
    },
  });

  return render(<RetirementPlannerTotalsSummary />);
};

it("renders", () => {
  setup();

  expect(
    screen.queryAllByText("Retirement Planner Total And Annual Spend")
  ).toHaveLength(3);
});
