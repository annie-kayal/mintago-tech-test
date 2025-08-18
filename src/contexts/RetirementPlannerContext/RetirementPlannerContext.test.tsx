import React, { act, ReactNode } from "react";
import { renderHook } from "@testing-library/react";

import {
  RetirementPlannerProvider,
  useRetirementPlannerContext,
} from "./RetirementPlannerContext";
import {
  mockDecliningPensionPotUponRetirementAge,
  mockPensionInvestments,
  mockProjectedPensionPotForDesiredAnnualSalary,
  mockProjectedPensionPotFromContributions,
  mockProjectedPensionPotUponValue,
} from "@/mockData/retirementPlanner";

const wrapper = ({ children }: { children: ReactNode }) => {
  return <RetirementPlannerProvider>{children}</RetirementPlannerProvider>;
};

const setup = () =>
  renderHook(() => useRetirementPlannerContext(), { wrapper });

it("initialises correctly", () => {
  const { result } = setup();

  expect(result.current.annualPensionContrbution).toBe(0);
  expect(
    result.current.decliningPensionBasedOnRecommendedAnnualSpend
  ).toStrictEqual([]);
  expect(result.current.estimatedPensionTotal).toBe(0);
  expect(result.current.isGraphViewable).toBe(false);
  expect(result.current.monthlyEmployeeContributionForDesiredPensionPot).toBe(
    0
  );
  expect(result.current.numberOfYearsRetirementMustLast).toBe(16);
  expect(
    result.current.penionPotProjectionBasedOnMonthlyContributions
  ).toStrictEqual(mockProjectedPensionPotFromContributions);
  expect(result.current.perAnnualIncome).toBe(0);
  expect(
    result.current.projectedPensionPotContributionsForDesiredIncome
  ).toStrictEqual(mockProjectedPensionPotForDesiredAnnualSalary);
  expect(result.current.retirementPlannerValues).toStrictEqual({
    retirementAge: 65,
    desiredAnnualIncome: 0,
    employeeMonthlyContribution: 0,
    employerMonthlyContribution: 0,
  });
  expect(typeof result.current.setRetirementPlannerValues).toBe("function");
  expect(result.current.totalMonthlyPensionContribution).toBe(0);
});

it("updates the values as expected once retirement values have been set", () => {
  const { result } = setup();

  act(() =>
    result.current.setRetirementPlannerValues({
      retirementAge: 68,
      desiredAnnualIncome: 10000,
      employerMonthlyContribution: 85.48,
      employeeMonthlyContribution: 112.65,
    })
  );

  expect(result.current.perAnnualIncome).toBe(7864.236923076924);
  expect(result.current.estimatedPensionTotal).toBe(102235.08);
  expect(result.current.isGraphViewable).toBe(true);
  expect(result.current.numberOfYearsRetirementMustLast).toBe(13);
  expect(result.current.totalMonthlyPensionContribution).toBe(198.13);
  expect(result.current.annualPensionContrbution).toBe(2377.56);
  expect(result.current.monthlyEmployeeContributionForDesiredPensionPot).toBe(
    166.51999999999998
  );
  expect(
    result.current.decliningPensionBasedOnRecommendedAnnualSpend
  ).toStrictEqual(mockDecliningPensionPotUponRetirementAge);
  expect(
    result.current.projectedPensionPotContributionsForDesiredIncome
  ).toStrictEqual(mockProjectedPensionPotUponValue);
  expect(
    result.current.penionPotProjectionBasedOnMonthlyContributions
  ).toStrictEqual(mockPensionInvestments);
});
