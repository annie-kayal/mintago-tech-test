import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  TRetirementPlannerContext,
  useRetirementPlannerContext,
} from "@/contexts/RetirementPlannerContext/RetirementPlannerContext";

import { RetirementPlannerForm } from "./RetirementPlannerForm";

jest.mock("components/RetirementPlannerInputs", () => ({
  RetirementPlannerAgeInput: () => <div>Retirement Planner Age Input</div>,
  RetirementPlannerAnnualIncomeInput: () => (
    <div>Retirement Planner Annual Income Input</div>
  ),
  RetirementPlannerEmployeeContributionInput: () => (
    <div>Retirement Planner Employee Contribution Input</div>
  ),
  RetirementPlannerEmployerContributionInput: () => (
    <div>Retirement Planner Employer Contribution Input</div>
  ),
}));

jest.mock("contexts/RetirementPlannerContext/RetirementPlannerContext");
const mockRetirementPlannerContext = useRetirementPlannerContext as jest.Mock<
  Partial<TRetirementPlannerContext>
>;

const mockSetRetirementPlannerValues = jest.fn();
const setup = () => {
  mockRetirementPlannerContext.mockReturnValue({
    setRetirementPlannerValues: mockSetRetirementPlannerValues,
  });

  render(<RetirementPlannerForm />);
};

it("renders", () => {
  setup();

  expect("Retirement Planner Age Input").toBeDefined();
  expect("Retirement Planner Annual Income Input").toBeDefined();
  expect("Retirement Planner Annual Income Input").toBeDefined();
  expect("Retirement Planner Employer Contribution Input").toBeDefined();
  expect("Save and see prediction").toBeDefined();
});

it("calls the expected function when the button element is pressed", () => {
  setup();

  const button = screen.getByText("Save and see prediction");

  fireEvent.click(button);

  expect(mockSetRetirementPlannerValues).toHaveBeenCalledTimes(1);
});
