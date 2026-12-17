import { useMemo } from 'react';
import {
  Area,
  CartesianGrid,
  ComposedChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';

import KeyValueModel from '../types/KeyValueModel';

interface Props {
  timeseries: KeyValueModel<Date, number>[];
  formatDate: (date: Date) => string;
  formatNumber: (value: number) => string;
}

interface ChartDataPoint {
  x: number;
  key: Date;
  value: number;
  positive: number | null;
  negative: number | null;
}

function ZeroCenteredChart({ timeseries, formatDate, formatNumber }: Props) {
  const chartData = useMemo<ChartDataPoint[]>(() => {
    const result: ChartDataPoint[] = [];

    timeseries.forEach((item, index) => {
      const x = item.key.getTime();
      const previous = timeseries[index - 1];

      if (previous && previous.value * item.value < 0) {
        const t = -previous.value / (item.value - previous.value);

        const previousX = previous.key.getTime();
        const zeroX = previousX + (x - previousX) * t;

        result.push({
          x: zeroX,
          key: new Date(zeroX),
          value: 0,
          positive: 0,
          negative: 0
        });
      }

      result.push({
        x,
        key: item.key,
        value: item.value,
        positive: item.value >= 0 ? item.value : null,
        negative: item.value <= 0 ? item.value : null
      });
    });

    return result;
  }, [timeseries]);

  const yDomain = useMemo<[number, number]>(() => {
    const values = timeseries.map((item) => item.value).filter(Number.isFinite);

    const min = Math.min(0, ...values);
    const max = Math.max(0, ...values);

    const padding = (max - min) * 0.1 || 1;

    return [min - padding, max + padding];
  }, [timeseries]);

  const xDomain = useMemo<[number, number]>(() => {
    if (timeseries.length === 0) {
      return [0, 1];
    }

    const values = timeseries.map((item) => item.key.getTime());

    const min = Math.min(...values);
    const max = Math.max(...values);

    return min === max ? [min - 86400000, max + 86400000] : [min, max];
  }, [timeseries]);

  return (
    <>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={chartData} margin={{ top: 12, right: 8, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id="positiveGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d8a3" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#22d8a3" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="negativeGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f05b5b" stopOpacity={0} />
              <stop offset="100%" stopColor="#f05b5b" stopOpacity={0.3} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--grid)" vertical={false} strokeDasharray="3 5" />
          <XAxis
            type="number"
            dataKey="x"
            scale="time"
            domain={xDomain}
            axisLine={false}
            tickLine={false}
            tick={{
              fill: 'var(--muted)',
              fontSize: 11
            }}
            tickFormatter={(value: number) => formatDate(new Date(value))}
            minTickGap={25}
            dy={9}
          />
          <YAxis
            domain={yDomain}
            axisLine={false}
            tickLine={false}
            tick={{
              fill: 'var(--muted)',
              fontSize: 11
            }}
            tickFormatter={formatNumber}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) {
                return null;
              }
              const point = payload[0].payload as ChartDataPoint;
              return (
                <div
                  style={{
                    background: 'var(--panel)',
                    border: '1px solid var(--border)',
                    borderRadius: 8,
                    padding: '8px 12px'
                  }}
                >
                  <div
                    style={{
                      color: 'var(--muted)',
                      fontSize: 11,
                      marginBottom: 4
                    }}
                  >
                    {formatDate(point.key)}
                  </div>
                  <div
                    style={{
                      color: point.value >= 0 ? '#22d8a3' : '#f05b5b',
                      fontSize: 13,
                      fontWeight: 600
                    }}
                  >
                    {formatNumber(point.value)}
                  </div>
                </div>
              );
            }}
            cursor={{
              stroke: 'var(--border)',
              strokeDasharray: '4 4'
            }}
          />
          <ReferenceLine y={0} stroke="var(--border)" strokeDasharray="3 3" />
          <Area
            type="linear"
            dataKey="positive"
            stroke="#22d8a3"
            strokeWidth={1}
            fill="url(#positiveGradient)"
            baseValue={0}
            dot={false}
            activeDot={{
              r: 4,
              fill: '#22d8a3',
              stroke: 'var(--panel)',
              strokeWidth: 1
            }}
            connectNulls={false}
            isAnimationActive={false}
          />
          <Area
            type="linear"
            dataKey="negative"
            stroke="#f05b5b"
            strokeWidth={1}
            fill="url(#negativeGradient)"
            baseValue={0}
            dot={false}
            activeDot={{
              r: 4,
              fill: '#f05b5b',
              stroke: 'var(--panel)',
              strokeWidth: 1
            }}
            connectNulls={false}
            isAnimationActive={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </>
  );
}

export default ZeroCenteredChart;
