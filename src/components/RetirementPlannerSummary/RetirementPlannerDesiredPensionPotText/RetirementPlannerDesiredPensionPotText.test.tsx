import React from "react";
import { render, screen } from "@testing-library/react";
import { formatCurrency } from "@/helpers/formatCurrency";

import {
  RetirementPlannerDesiredPensionPotText,
  TRetirementPlannerDesiredPensionPotText,
} from "./RetirementPlannerDesiredPensionPotText";

jest.mock("@/src/helpers/formatCurrency");
const mockFormatCurrency = formatCurrency as jest.Mock;

const defaultProps: TRetirementPlannerDesiredPensionPotText = {
  monthlyEmployeeContributionForDesiredPensionPot: 82,
  desiredAnnualIncome: 320000,
};

const setup = () => {
  mockFormatCurrency.mockReturnValueOnce("£320,000");
  mockFormatCurrency.mockReturnValueOnce("£82");

  return render(<RetirementPlannerDesiredPensionPotText {...defaultProps} />);
};

it("renders", () => {
  setup();

  expect(
    screen.getByText(
      "In order to achieve your desired goal of £320,000, you'll need contribute £82 per month into your pension"
    )
  );
});
