import React, { ReactNode, useContext, useState, useMemo } from "react";
import {
  ASSUMED_USER_AGE,
  ASSUMED_USER_LIVE_TILL,
  DEFAULT_RETIREMENT_AGE,
  ageLabels,
} from "@/constants/retirementPlanner";

export type TRetirementPlannerContext = {
  setRetirementPlannerValues: (props: TRetirementPlannerInputs) => void;
  penionPotProjectionBasedOnMonthlyContributions: [number, number][];
  isGraphViewable: boolean;
  numberOfYearsRetirementMustLast: number;
  retirementPlannerValues: TRetirementPlannerInputs;
  projectedPensionPotContributionsForDesiredIncome: [number, number][];
  decliningPensionBasedOnRecommendedAnnualSpend: [number, number][];
  perAnnualIncome: number;
  estimatedPensionTotal: number;
  totalMonthlyPensionContribution: number;
  annualPensionContrbution: number;
  monthlyEmployeeContributionForDesiredPensionPot: number;
};

export type TRetirementPlannerInputs = {
  retirementAge: number;
  desiredAnnualIncome: number;
  employerMonthlyContribution: number;
  employeeMonthlyContribution: number;
};

const RetirementPlannerContext = React.createContext<
  undefined | TRetirementPlannerContext
>(undefined);

export const useRetirementPlannerContext = () => {
  const context = useContext(RetirementPlannerContext);

  if (!context) {
    throw new Error(
      `useRetirementPlannerContext  must be wrapped in the RetirementPlannerContext.Provider`
    );
  }

  return context;
};

export const RetirementPlannerProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [retirementPlannerValues, setRetirementPlannerValues] =
    useState<TRetirementPlannerInputs>({
      retirementAge: Number(DEFAULT_RETIREMENT_AGE),
      desiredAnnualIncome: 0,
      employeeMonthlyContribution: 0,
      employerMonthlyContribution: 0,
    });

  const {
    numberOfYearsContributngToPension,
    numberOfYearsRetirementMustLast,
    totalMonthlyPensionContribution,
  } = useMemo(
    () => ({
      numberOfYearsRetirementMustLast:
        ASSUMED_USER_LIVE_TILL - retirementPlannerValues.retirementAge,

      totalMonthlyPensionContribution:
        retirementPlannerValues.employerMonthlyContribution +
        retirementPlannerValues.employeeMonthlyContribution,
      numberOfYearsContributngToPension:
        retirementPlannerValues.retirementAge - ASSUMED_USER_AGE,
    }),
    [retirementPlannerValues]
  );

  const annualPensionContrbution = useMemo(
    () => totalMonthlyPensionContribution * 12,
    [totalMonthlyPensionContribution]
  );

  const estimatedPensionTotal = useMemo(
    () => annualPensionContrbution * numberOfYearsContributngToPension,
    [annualPensionContrbution]
  );

  const perAnnualIncome = useMemo(
    () => estimatedPensionTotal / numberOfYearsRetirementMustLast,
    [estimatedPensionTotal, numberOfYearsRetirementMustLast]
  );

  const pensionPotDesiredTotal = useMemo(
    () =>
      numberOfYearsRetirementMustLast *
        retirementPlannerValues?.desiredAnnualIncome || 0,
    [
      numberOfYearsRetirementMustLast,
      retirementPlannerValues.desiredAnnualIncome,
    ]
  );

  const annualInvestmentTotalForDesiredPensionPot = useMemo(
    () => pensionPotDesiredTotal / numberOfYearsContributngToPension,
    [pensionPotDesiredTotal, numberOfYearsContributngToPension]
  );

  const penionPotProjectionBasedOnMonthlyContributions = useMemo(() => {
    let totalInvestedForPension = 0;

    return ageLabels.reduce((accum: [number, number][], currentAge) => {
      if (currentAge && currentAge === ASSUMED_USER_AGE) {
        totalInvestedForPension = annualInvestmentTotalForDesiredPensionPot;
        accum.push([ASSUMED_USER_AGE, annualPensionContrbution]);
      } else if (
        currentAge &&
        currentAge <= retirementPlannerValues.retirementAge
      ) {
        totalInvestedForPension =
          totalInvestedForPension + annualPensionContrbution;
        accum.push([currentAge, totalInvestedForPension]);
      }

      return accum;
    }, []);
  }, [
    ageLabels,
    annualPensionContrbution,
    retirementPlannerValues.retirementAge,
  ]);

  const agesPensionPotToBeUsed = useMemo(
    () =>
      ageLabels.filter((age) => {
        if (age) {
          return age >= retirementPlannerValues.retirementAge;
        }
      }),
    [ageLabels, retirementPlannerValues.retirementAge]
  );

  const monthlyContributionForDesiredPensionPot = useMemo(
    () => Math.ceil(annualInvestmentTotalForDesiredPensionPot / 12),
    [
      annualInvestmentTotalForDesiredPensionPot,
      retirementPlannerValues.employerMonthlyContribution,
    ]
  );

  const monthlyEmployeeContributionForDesiredPensionPot = useMemo(
    () =>
      monthlyContributionForDesiredPensionPot -
      retirementPlannerValues.employerMonthlyContribution,
    [
      monthlyContributionForDesiredPensionPot,
      retirementPlannerValues.employerMonthlyContribution,
    ]
  );

  const projectedPensionPotContributionsForDesiredIncome = useMemo(() => {
    const annualInvestmentForDesiredPension =
      monthlyContributionForDesiredPensionPot * 12;
    let totalDesiredPensionPot = 0;

    return ageLabels.reduce((accum: [number, number][], currentAge, index) => {
      if (currentAge === ASSUMED_USER_AGE) {
        totalDesiredPensionPot = annualInvestmentForDesiredPension;
        accum.push([ASSUMED_USER_AGE, annualInvestmentForDesiredPension]);
      } else if (
        currentAge &&
        currentAge <= retirementPlannerValues.retirementAge
      ) {
        totalDesiredPensionPot =
          totalDesiredPensionPot + annualInvestmentForDesiredPension;
        accum.push([currentAge, totalDesiredPensionPot]);
      }

      return accum;
    }, []);
  }, [
    monthlyContributionForDesiredPensionPot,
    ASSUMED_USER_AGE,
    monthlyContributionForDesiredPensionPot,
    ageLabels,
    retirementPlannerValues.retirementAge,
  ]);

  const decliningPensionBasedOnRecommendedAnnualSpend = useMemo(() => {
    let remainingPensionPotValue = estimatedPensionTotal;

    if (agesPensionPotToBeUsed.length && estimatedPensionTotal > 0) {
      return agesPensionPotToBeUsed.reduce(
        (accum: [number, number][], pensionAge) => {
          if (
            pensionAge &&
            pensionAge === retirementPlannerValues.retirementAge
          ) {
            accum.push([pensionAge, remainingPensionPotValue]);
          } else if (pensionAge) {
            remainingPensionPotValue =
              remainingPensionPotValue - perAnnualIncome;
            accum.push([pensionAge, remainingPensionPotValue]);
          }
          return accum;
        },
        []
      );
    }

    return [];
  }, [
    estimatedPensionTotal,
    perAnnualIncome,
    retirementPlannerValues.retirementAge,
  ]);

  const isGraphViewable =
    penionPotProjectionBasedOnMonthlyContributions.length > 1 &&
    decliningPensionBasedOnRecommendedAnnualSpend.length > 1 &&
    projectedPensionPotContributionsForDesiredIncome.length > 1;

  const contextValues = useMemo(
    () => ({
      perAnnualIncome,
      estimatedPensionTotal,
      penionPotProjectionBasedOnMonthlyContributions,
      isGraphViewable,
      setRetirementPlannerValues,
      numberOfYearsRetirementMustLast,
      retirementPlannerValues,
      projectedPensionPotContributionsForDesiredIncome,
      decliningPensionBasedOnRecommendedAnnualSpend,
      totalMonthlyPensionContribution,
      annualPensionContrbution,
      monthlyEmployeeContributionForDesiredPensionPot,
    }),
    [
      perAnnualIncome,
      estimatedPensionTotal,
      penionPotProjectionBasedOnMonthlyContributions,
      isGraphViewable,
      setRetirementPlannerValues,
      numberOfYearsRetirementMustLast,
      retirementPlannerValues,
      projectedPensionPotContributionsForDesiredIncome,
      decliningPensionBasedOnRecommendedAnnualSpend,
      monthlyContributionForDesiredPensionPot,
      totalMonthlyPensionContribution,
      annualPensionContrbution,
      monthlyEmployeeContributionForDesiredPensionPot,
    ]
  );

  return (
    <RetirementPlannerContext.Provider value={contextValues}>
      {children}
    </RetirementPlannerContext.Provider>
  );
};
