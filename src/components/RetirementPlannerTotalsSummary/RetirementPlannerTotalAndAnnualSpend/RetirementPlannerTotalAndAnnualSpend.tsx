import React, { memo } from "react";
import { formatCurrency } from "@/helpers/formatCurrency";

export type TRetirementPlannerTotalAndAnnualSpend = {
  total: number;
  annualSpend: number;
  title: string;
  legendColor: string;
};

export const RetirementPlannerTotalAndAnnualSpend = memo(
  function RetirementPlannerTotalAndAnnualSpendComponent({
    total,
    annualSpend,
    title,
    legendColor,
  }: TRetirementPlannerTotalAndAnnualSpend) {
    return (
      <div className="text-center">
        <div className="flex items-center">
          <div className={`h-2 w-2 rounded-xl bg-[${legendColor}] mr-1`} />
          <p className="text-sm text-zinc-400">{title}</p>
        </div>
        <p className="text-lg font-semibold">{formatCurrency(total)}</p>
        <span className="text-sm text-zinc-400">
          {formatCurrency(annualSpend)}/yr
        </span>
      </div>
    );
  }
);
