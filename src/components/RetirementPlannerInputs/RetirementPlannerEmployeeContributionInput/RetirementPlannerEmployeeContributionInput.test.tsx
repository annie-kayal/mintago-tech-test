import React from "react";
import { render, screen } from "@testing-library/react";

import {
  RetirementPlannerEmployeeContributionInput,
  TRetirementPlannerEmployeeContributionInput,
} from "./RetirementPlannerEmployeeContributionInput";

jest.mock("components/RetirementPlannerInput", () => ({
  RetirementPlannerInput: () => <p>Retirement Planner Input</p>,
}));

const defaultProps: TRetirementPlannerEmployeeContributionInput = {
  employeeMonthlyContribution: "100",
  setEmployeeMonthlyContribition: jest.fn(),
};

const setup = () => {
  return render(
    <RetirementPlannerEmployeeContributionInput {...defaultProps} />
  );
};

it("renders", () => {
  setup();

  expect(screen.getByText("Retirement Planner Input")).toBeDefined();
});
