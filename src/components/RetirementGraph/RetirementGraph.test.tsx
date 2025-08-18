import React from "react";
import { render, screen } from "@testing-library/react";

import {
  TRetirementPlannerContext,
  useRetirementPlannerContext,
} from "@/contexts/RetirementPlannerContext";
import { RetirementGraph } from "./RetirementGraph";

jest.mock("react-chartjs-2", () => ({
  ...jest.requireActual("react-chartjs-2"),
  Line: () => <div>Line</div>,
}));

jest.mock("@/contexts/RetirementPlannerContext");
const mockUseRetirementPlannerContext =
  useRetirementPlannerContext as jest.Mock<Partial<TRetirementPlannerContext>>;

const setup = (overrides?: Partial<TRetirementPlannerContext>) => {
  mockUseRetirementPlannerContext.mockReturnValue({
    isGraphViewable: true,
    projectedPensionPotContributionsForDesiredIncome: [],
    penionPotProjectionBasedOnMonthlyContributions: [],
    decliningPensionBasedOnRecommendedAnnualSpend: [],
    ...overrides,
  });

  return render(<RetirementGraph />);
};

it("renders", () => {
  setup();

  expect(screen.getByText("Line")).toBeDefined();
});

it("does not render the graph if isGraphViewable is false", () => {
  setup({ isGraphViewable: false });

  expect(screen.queryAllByText("Line")).toHaveLength(0);
});
