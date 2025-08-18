import React from "react";
import { render, screen } from "@testing-library/react";
import {
  RetirementPlannerAgeInput,
  TRetirementPlannerAgeInput,
} from "./RetirementPlannerAgeInput";

jest.mock("components/RetirementPlannerInput", () => ({
  RetirementPlannerInput: () => <p>Retirement Planner Input</p>,
}));

const defaultProps: TRetirementPlannerAgeInput = {
  proposedRetirementAge: "25",
  setProposedRetirementAge: jest.fn(),
};

const setup = () => {
  return render(<RetirementPlannerAgeInput {...defaultProps} />);
};

it("renders", () => {
  setup();

  expect(screen.getByText("Retirement Planner Input")).toBeDefined();
});
