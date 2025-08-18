import React from "react";
import { render, screen } from "@testing-library/react";
import {
  TRetirementPlannerContext,
  useRetirementPlannerContext,
} from "@/contexts/RetirementPlannerContext/RetirementPlannerContext";
import { RetirementPlannerSummary } from "./RetirementPlannerSummary";

jest.mock(
  "@/components/RetirementPlannerSummary/RetirementPlannerAnnualIncomeText",
  () => ({
    RetirementPlannerAnnualIncomeText: () => (
      <div>Retirement Planner Annual Income Text</div>
    ),
  })
);

jest.mock(
  "@/components/RetirementPlannerSummary/RetirementPlannerDesiredPensionPotText",
  () => ({
    RetirementPlannerDesiredPensionPotText: () => (
      <div>Retirement Planne rDesired Pension Pot Text</div>
    ),
  })
);

jest.mock("@/contexts/RetirementPlannerContext/RetirementPlannerContext");
const mockUseRetirementPlannerContext =
  useRetirementPlannerContext as jest.Mock<Partial<TRetirementPlannerContext>>;

const setup = (contextOverrides?: Partial<TRetirementPlannerContext>) => {
  mockUseRetirementPlannerContext.mockReturnValue({
    perAnnualIncome: 82000,
    retirementPlannerValues: {
      retirementAge: 65,
      desiredAnnualIncome: 200000,
      employeeMonthlyContribution: 55,
      employerMonthlyContribution: 82,
    },
    monthlyEmployeeContributionForDesiredPensionPot: 103,
    ...contextOverrides,
  });

  return render(<RetirementPlannerSummary />);
};

it("renders", () => {
  setup();

  expect(screen.getByText("Your Retirement Summary")).toBeDefined();
  expect(
    screen.getByText("Retirement Planner Annual Income Text")
  ).toBeDefined();
  expect(
    screen.getByText("Retirement Planne rDesired Pension Pot Text")
  ).toBeDefined();
});

it("should not render the component if one of the extracted context values are 0", () => {
  setup({ perAnnualIncome: 0 });

  expect(screen.queryAllByText("Your Retirement Summary")).toHaveLength(0);
});
