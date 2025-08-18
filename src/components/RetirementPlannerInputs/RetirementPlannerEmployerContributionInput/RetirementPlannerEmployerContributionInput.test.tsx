import React from "react";
import { render, screen } from "@testing-library/react";

import {
  RetirementPlannerEmployerContributionInput,
  TRetirementPlannerEmployerContributionInput,
} from "./RetirementPlannerEmployerContributionInput";

jest.mock("components/RetirementPlannerInput", () => ({
  RetirementPlannerInput: () => <p>Retirement Planner Input</p>,
}));

const defaultProps: TRetirementPlannerEmployerContributionInput = {
  employerMonthlyContribution: "100",
  setEmployerMonthlyContribition: jest.fn(),
};

const setup = () => {
  return render(
    <RetirementPlannerEmployerContributionInput {...defaultProps} />
  );
};

it("renders", () => {
  setup();

  expect(screen.getByText("Retirement Planner Input")).toBeDefined();
});
