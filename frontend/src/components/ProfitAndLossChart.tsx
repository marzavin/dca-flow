import ZeroCenteredChart from './ZeroCenteredChart';
import { MONTHS } from '../helpers/DateFormatter';
import { formatMoneyAxis } from '../helpers/MoneyFormatter';
import KeyValueModel from '../types/KeyValueModel';

interface Props {
  profitAndLoss: KeyValueModel<Date, number>[];
}

function ProfitAndLossChart({ profitAndLoss }: Props) {
  const formatYAxisTick = (value: number): string => {
    return formatMoneyAxis(value);
  };

  const pad = (value: number): string => {
    return value.toString().padStart(2, '0');
  };

  const formatXAxisTick = (value: Date): string => {
    return `${pad(value.getDate())} ${MONTHS[value.getMonth()]}`;
  };

  return (
    <section className="panel performance-panel">
      <div className="panel-heading">
        <div>
          <h2>Profit & Loss</h2>
          <p className="panel-subtitle">Growth of portfolio value against invested capital</p>
        </div>
      </div>
      <div className="performance-chart">
        <ZeroCenteredChart timeseries={profitAndLoss} formatDate={formatXAxisTick} formatNumber={formatYAxisTick} />
      </div>
    </section>
  );
}

export default ProfitAndLossChart;
