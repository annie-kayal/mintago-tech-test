import React from "react";
import { render, screen } from "@testing-library/react";

import { RetirementPlannerSection } from "./RetirementPlannerSection";

jest.mock("@/components/RetirementPlannerContributionSummary", () => ({
  RetirementPlannerContributionSummary: () => (
    <div>Retirement Planner Contribution Summary</div>
  ),
}));

jest.mock("@/components/RetirementPlannerForm", () => ({
  RetirementPlannerForm: () => <div>Retirement Planner Form</div>,
}));

const setup = () => render(<RetirementPlannerSection />);

it("renders", () => {
  setup();

  expect(screen.getByText("Design Your Retirement")).toBeDefined();
  expect(
    screen.getByText("Retirement Planner Contribution Summary")
  ).toBeDefined();
  expect(screen.getByText("Retirement Planner Form")).toBeDefined();
});
