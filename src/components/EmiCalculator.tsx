import { useState } from 'react';
import { calculateEmi, formatCurrencyFull } from '../utils/listings';

interface EmiCalculatorProps {
  propertyPrice: number;
}

export function EmiCalculator({ propertyPrice }: EmiCalculatorProps) {
  const defaultDownPercent = 20;
  const [downPercent, setDownPercent] = useState(defaultDownPercent);
  const [annualRate, setAnnualRate] = useState(8.75);
  const [tenureYears, setTenureYears] = useState(20);

  const downPayment = Math.round((propertyPrice * downPercent) / 100);
  const loanPrincipal = Math.max(0, propertyPrice - downPayment);
  const result = calculateEmi(loanPrincipal, annualRate, tenureYears);

  return (
    <section
      aria-labelledby="emi-heading"
      className="rounded-[16px] bg-[#EEF4F9] p-6 sm:p-7 space-y-6"
    >
      <div className="space-y-1">
        <h2 id="emi-heading" className="text-[22px] font-semibold tracking-tight text-[#12233D]">
          Estimated monthly EMI
        </h2>
        <p className="text-[14px] text-[#465A75]">
          Indicative estimate for sale purchases. Confirm final rates directly with your lender.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[14px]">
            <label htmlFor="emi-down" className="font-medium text-[#12233D]">
              Down payment
            </label>
            <span className="font-semibold text-[#1F5A96] tabular-nums">
              {downPercent}%
            </span>
          </div>
          <input
            id="emi-down"
            type="range"
            min={10}
            max={60}
            step={5}
            value={downPercent}
            onChange={(e) => setDownPercent(Number(e.target.value))}
            className="w-full accent-[#1F5A96]"
          />
          <p className="text-[13px] text-[#465A75] tabular-nums">
            {formatCurrencyFull(downPayment)}
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-[14px]">
            <label htmlFor="emi-rate" className="font-medium text-[#12233D]">
              Interest rate
            </label>
            <span className="font-semibold text-[#1F5A96] tabular-nums">
              {annualRate.toFixed(2)}%
            </span>
          </div>
          <input
            id="emi-rate"
            type="range"
            min={6.5}
            max={12.5}
            step={0.25}
            value={annualRate}
            onChange={(e) => setAnnualRate(Number(e.target.value))}
            className="w-full accent-[#1F5A96]"
          />
          <p className="text-[13px] text-[#465A75]">Annual reducing balance</p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-[14px]">
            <label htmlFor="emi-tenure" className="font-medium text-[#12233D]">
              Loan tenure
            </label>
            <span className="font-semibold text-[#1F5A96] tabular-nums">
              {tenureYears} yrs
            </span>
          </div>
          <input
            id="emi-tenure"
            type="range"
            min={5}
            max={30}
            step={1}
            value={tenureYears}
            onChange={(e) => setTenureYears(Number(e.target.value))}
            className="w-full accent-[#1F5A96]"
          />
          <p className="text-[13px] text-[#465A75] tabular-nums">
            {tenureYears * 12} monthly instalments
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 rounded-[12px] bg-white p-5 sm:grid-cols-3 shadow-soft">
        <div>
          <p className="text-[13px] text-[#465A75]">Monthly EMI</p>
          <p className="mt-1 text-[24px] font-semibold tracking-tight text-[#12233D] tabular-nums">
            {formatCurrencyFull(result.monthlyEmi)}
          </p>
        </div>
        <div>
          <p className="text-[13px] text-[#465A75]">Loan amount</p>
          <p className="mt-1 text-[19px] font-semibold text-[#12233D] tabular-nums">
            {formatCurrencyFull(loanPrincipal)}
          </p>
        </div>
        <div>
          <p className="text-[13px] text-[#465A75]">Total interest</p>
          <p className="mt-1 text-[19px] font-semibold text-[#12233D] tabular-nums">
            {formatCurrencyFull(result.totalInterest)}
          </p>
        </div>
      </div>
    </section>
  );
}
