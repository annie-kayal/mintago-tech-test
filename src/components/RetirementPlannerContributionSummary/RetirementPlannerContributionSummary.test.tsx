import React from "react";
import { render, screen } from "@testing-library/react";
import { formatCurrency } from "@/helpers/formatCurrency";
import {
  TRetirementPlannerContext,
  useRetirementPlannerContext,
} from "@/contexts/RetirementPlannerContext/RetirementPlannerContext";

import { RetirementPlannerContributionSummary } from "./RetirementPlannerContributionSummary";

jest.mock("@/contexts/RetirementPlannerContext/RetirementPlannerContext");
const mockUseRetirementPlannerContext =
  useRetirementPlannerContext as jest.Mock<Partial<TRetirementPlannerContext>>;

jest.mock("@/src/helpers/formatCurrency");
const mockFormatCurrency = formatCurrency as jest.Mock;

const setup = () => {
  mockUseRetirementPlannerContext.mockReturnValue({
    totalMonthlyPensionContribution: 300,
    annualPensionContrbution: 12000,
  });

  mockFormatCurrency.mockReturnValueOnce("£300");
  mockFormatCurrency.mockReturnValueOnce("£12,000");

  return render(<RetirementPlannerContributionSummary />);
};

it("renders", () => {
  setup();

  expect(screen.getByText("Contribution Summary")).toBeDefined();
  expect(screen.getByText("Total Monthly Contrbution:")).toBeDefined();
  expect(screen.getByText("£300")).toBeDefined();
  expect(screen.getByText("Total Annual Contribution:")).toBeDefined();
  expect(screen.getByText("£12,000")).toBeDefined();
});
