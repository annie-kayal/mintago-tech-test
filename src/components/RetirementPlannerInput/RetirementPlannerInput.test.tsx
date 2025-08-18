import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";

import {
  RetirementPlannerInput,
  TRetirementPlannerInput,
} from "./RetirementPlannerInput";

const mockOnChange = jest.fn();

const defaultProps: TRetirementPlannerInput = {
  onChange: mockOnChange,
  value: "32",
  label: "Input Label",
  id: "input id",
};

const setup = () => {
  render(<RetirementPlannerInput {...defaultProps} />);
};

it("renders", () => {
  setup();

  expect("Input Label").toBeDefined();
});

it("calls the expected onChange function when the input is changing", () => {
  setup();

  const input = screen.getByLabelText("Input Label");

  fireEvent.change(input, { target: { value: "45" } });

  expect(mockOnChange).toHaveBeenCalled();
});

it("contains the value which has been passed to it", () => {
  setup();

  const inputValue = screen.getByDisplayValue("32");

  expect(inputValue).toBeDefined();
});
