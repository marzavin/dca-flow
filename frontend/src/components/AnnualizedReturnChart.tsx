import ZeroCenteredChart from './ZeroCenteredChart';
import { MONTHS } from '../helpers/DateFormatter';
import KeyValueModel from '../types/KeyValueModel';

interface Props {
  annualizedReturn: KeyValueModel<Date, number>[];
}

function AnnualizedReturnChart({ annualizedReturn }: Props) {
  const formatYAxisTick = (value: number): string => {
    return `${(value * 100).toFixed(0)}%`;
  };

  const pad = (value: number): string => {
    return value.toString().padStart(2, '0');
  };

  const formatXAxisTick = (value: Date): string => {
    return `${pad(value.getDate())} ${MONTHS[value.getMonth()]}`;
  };

  return (
    <section className="panel annualized-return-panel">
      <div className="panel-heading">
        <div>
          <h2>Annualized Return</h2>
          <p className="panel-subtitle">Average annual return over the investment period</p>
        </div>
      </div>
      <div className="annualized-return-chart">
        <ZeroCenteredChart timeseries={annualizedReturn} formatDate={formatXAxisTick} formatNumber={formatYAxisTick} />
      </div>
    </section>
  );
}

export default AnnualizedReturnChart;
