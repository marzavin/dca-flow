import { TrendingUp } from 'lucide-react';

import MetricCard from './MetricCard';
import MetricFormat from '../enums/MetricFormat';
import MetricsStateModel from '../types/MetricsStateModel';

import './MetricsGrid.less';

interface Props {
  timeline: MetricsStateModel[];
}

function MetricsGrid({ timeline }: Props) {
  return (
    <>
      {timeline.length > 0 && (
        <div className="metrics-grid">
          <MetricCard
            key="total-investments"
            icon={TrendingUp}
            title="Total Investments"
            value={timeline[timeline.length - 1].totalInvestments}
            format={MetricFormat.Money}
            supportRanges={false}
            trend={timeline.map((item) => item.totalInvestments)}
          />
          <MetricCard
            key="total-holdings"
            icon={TrendingUp}
            title="Total Holdings"
            value={timeline[timeline.length - 1].totalHoldings}
            format={MetricFormat.Money}
            supportRanges={false}
            trend={timeline.map((item) => item.totalHoldings)}
          />
          <MetricCard
            key="profit-and-loss"
            icon={TrendingUp}
            title="Profit and Loss"
            value={timeline[timeline.length - 1].profitAndLoss}
            format={MetricFormat.Money}
            supportRanges={true}
            trend={timeline.map((item) => item.profitAndLoss)}
          />
          <MetricCard
            key="return-of-investments"
            icon={TrendingUp}
            title="Return of Investments"
            value={timeline[timeline.length - 1].returnOfInvestments}
            format={MetricFormat.Percent}
            supportRanges={true}
            trend={timeline.map((item) => item.returnOfInvestments)}
          />
          <MetricCard
            key="annualized-return"
            icon={TrendingUp}
            title="Annualized Return"
            value={timeline[timeline.length - 1].annualizedReturn}
            format={MetricFormat.Percent}
            supportRanges={true}
            trend={timeline.map((item) => item.annualizedReturn)}
          />
        </div>
      )}
    </>
  );
}

export default MetricsGrid;
