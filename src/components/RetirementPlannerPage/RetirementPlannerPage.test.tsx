import React from "react";
import { render, screen } from "@testing-library/react";
import { RetirementPlannerPage } from "./RetirementPlannerPage";

jest.mock("@/components/RetirementPlannerSection", () => ({
  RetirementPlannerSection: () => <div>Retirement Planner Section</div>,
}));

jest.mock("@/components/RetirementGraph", () => ({
  RetirementGraph: () => <div>Retirement Graph</div>,
}));

jest.mock("@/components/RetirementPlannerTotalsSummary", () => ({
  RetirementPlannerTotalsSummary: () => (
    <div>Retirement Planner Totals Summary</div>
  ),
}));

jest.mock("@/components/RetirementPlannerSummary", () => ({
  RetirementPlannerSummary: () => <div>Retirement Planner Summary</div>,
}));

const setup = () => render(<RetirementPlannerPage />);

it("renders", () => {
  setup();

  expect(screen.getByText("Retirement Planner Section")).toBeDefined();
  expect(screen.getByText("Retirement Graph")).toBeDefined();
  expect(screen.getByText("Retirement Planner Totals Summary")).toBeDefined();
  expect(screen.getByText("Retirement Planner Summary")).toBeDefined();
});
