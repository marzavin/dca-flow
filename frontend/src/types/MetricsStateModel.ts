interface MetricsStateModel {
  timestamp: Date;
  totalInvestments: number;
  totalHoldings: number;
  profitAndLoss: number;
  returnOfInvestments: number;
  annualizedReturn: number | null;
}

export default MetricsStateModel;
