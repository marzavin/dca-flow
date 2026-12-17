import { ArrowDownRight, ArrowUpRight, LucideIcon } from 'lucide-react';
import { useMemo } from 'react';

import MetricFormat from '../enums/MetricFormat';
import { formatMoneyFull } from '../helpers/MoneyFormatter';

interface MetricCardModel {
  icon: LucideIcon;
  title: string;
  value: number | null;
  format: MetricFormat;
  supportRanges: boolean;
  trend: (number | null)[];
}

interface TrendPoint {
  numberOfDays: number;
  value: number | null;
}

const getTrendPoints = (values: (number | null)[]): TrendPoint[] => {
  const lastDay = values[values.length - 1];
  const weekAgo = values.length < 7 ? values[0] : values[values.length - 7];
  const monthAgo = values.length < 30 ? values[0] : values[values.length - 30];

  return [
    {
      numberOfDays: values.length < 7 ? values.length : 7,
      value: lastDay === null || weekAgo === null ? null : lastDay - weekAgo
    },
    {
      numberOfDays: values.length < 30 ? values.length : 30,
      value: lastDay === null || monthAgo === null ? null : lastDay - monthAgo
    }
  ];
};

const formatNumber = (num: number) => {
  return Number(num.toFixed(2)).toLocaleString();
};

const formatValue = (format: MetricFormat, value: number | null) => {
  if (value === null) {
    return '-';
  }

  if (format === MetricFormat.Percent) {
    return `${formatNumber(value * 100)}%`;
  }

  if (format === MetricFormat.Money) {
    return formatMoneyFull(value);
  }

  return formatNumber(value);
};

function MetricCard({ icon: Icon, title, value, format, supportRanges, trend }: MetricCardModel) {
  const trendPoints = useMemo(() => getTrendPoints(trend), [trend]);

  const getValueClass = (supportRanges: boolean, value: number | null) => {
    if (!supportRanges || value === null) {
      return '';
    }

    if (value > 0) {
      return 'positive-value';
    } else if (value < 0) {
      return 'negative-value';
    }

    return '';
  };

  return (
    <section className="metric panel">
      <div className="metric-head">
        <span className={`metric-icon green`}>
          <Icon size={19} />
        </span>
        <span>{title}</span>
      </div>
      <div className={`metric-value ${getValueClass(supportRanges, value)}`}>{formatValue(format, value)}</div>
      <div className="metric-bottom">
        {trendPoints.map((item, index) => {
          return (
            <div key={index}>
              <span className={`metric-change ${getValueClass(true, item.value)}`}>
                {item.value !== null && item.value > 0 && <ArrowUpRight size={15} />}
                {item.value !== null && item.value < 0 && <ArrowDownRight size={15} />}{' '}
                {formatValue(format, item.value)}
              </span>
              <small>last {item.numberOfDays} days</small>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default MetricCard;
