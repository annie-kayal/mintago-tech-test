import React from "react";
import { render, screen } from "@testing-library/react";

import { formatCurrency } from "@/helpers/formatCurrency";
import {
  RetirementPlannerAnnualIncomeText,
  TRetirementPlannerAnnualIncomeText,
} from "./RetirementPlannerAnnualIncomeText";

jest.mock("@/src/helpers/formatCurrency");
const mockFormatCurrency = formatCurrency as jest.Mock;

const defaultProps: TRetirementPlannerAnnualIncomeText = {
  retirementAge: 77,
  perAnnualIncome: 34000,
};

const setup = () => {
  mockFormatCurrency.mockReturnValue("£34,000");
  render(<RetirementPlannerAnnualIncomeText {...defaultProps} />);
};

it("renders", () => {
  setup();

  expect(
    screen.getByText(
      "You could have £34,000 per year from 77 to until the age of 81."
    )
  ).toBeDefined();
});
