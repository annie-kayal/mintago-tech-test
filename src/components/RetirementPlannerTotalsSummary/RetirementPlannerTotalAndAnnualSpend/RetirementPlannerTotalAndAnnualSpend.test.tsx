import React from "react";
import { render, screen } from "@testing-library/react";

import { formatCurrency } from "@/helpers/formatCurrency";
import {
  RetirementPlannerTotalAndAnnualSpend,
  TRetirementPlannerTotalAndAnnualSpend,
} from "./RetirementPlannerTotalAndAnnualSpend";

jest.mock("@/src/helpers/formatCurrency");
const mockFormatCurrency = formatCurrency as jest.Mock;

const defaultProps: TRetirementPlannerTotalAndAnnualSpend = {
  total: 40000,
  annualSpend: 3200,
  title: "Mock title",
  legendColor: "A color",
};

const setup = () => {
  mockFormatCurrency.mockReturnValueOnce("£40,000");
  mockFormatCurrency.mockReturnValueOnce("£3,200");

  return render(<RetirementPlannerTotalAndAnnualSpend {...defaultProps} />);
};

it("renders", () => {
  setup();

  expect(screen.getByText("Mock title")).toBeDefined();
  expect(screen.getByText("£40,000")).toBeDefined();
  expect(screen.getByText("£3,200/yr")).toBeDefined();
});
