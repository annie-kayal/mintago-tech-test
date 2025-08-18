import React, { ReactElement } from "react";

export type TRetirementPlannerInput = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label: string;
  id: string;
};

export const RetirementPlannerInput = ({
  value,
  onChange,
  label,
  id,
}: TRetirementPlannerInput): ReactElement => {
  return (
    <>
      <label className="text-lg font-semibold" htmlFor={id}>
        {label}
      </label>
      <div className="border-slate-300 border-1 p-2 rounded-sm text-lg w-40 flex justify-between align-center bg-slate-50 my-5">
        <input
          type="number"
          value={value}
          onChange={onChange}
          className="text-base focus:outline-none"
          id={id}
        />
      </div>
    </>
  );
};
