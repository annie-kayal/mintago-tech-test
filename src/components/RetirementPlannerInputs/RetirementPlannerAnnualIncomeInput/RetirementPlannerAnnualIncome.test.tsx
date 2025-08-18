import React from "react";
import { render, screen } from "@testing-library/react";

import {
  RetirementPlannerAnnualIncomeInput,
  TRetirementPlannerAnnualIncomeInput,
} from "./RetirementPlannerAnnualIncomeInput";

jest.mock("components/RetirementPlannerInput", () => ({
  RetirementPlannerInput: () => <p>Retirement Planner Input</p>,
}));

const defaultProps: TRetirementPlannerAnnualIncomeInput = {
  proposedAnnualRetirementIncome: "7000",
  setProposedAnnualRetirementIncome: jest.fn(),
};

const setup = () => {
  return render(<RetirementPlannerAnnualIncomeInput {...defaultProps} />);
};

it("renders", () => {
  setup();

  expect(screen.getByText("Retirement Planner Input")).toBeDefined();
});
