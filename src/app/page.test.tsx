import React from "react";
import { render, screen } from "@testing-library/react";
import { RetirementPlannerProvider } from "@/contexts/RetirementPlannerContext";
import Page from "./page";

jest.mock("@/components/RetirementPlannerPage", () => ({
  RetirementPlannerPage: () => <div>Retirement Planner Page</div>,
}));

jest.mock("chart.js");

const setup = () => {
  return render(
    <RetirementPlannerProvider>
      <Page />
    </RetirementPlannerProvider>
  );
};

it("renders", () => {
  setup();

  expect(screen.getByText("Retirement Planner Page")).toBeDefined();
});
