import { useEffect, useState } from 'react';

import AssetsGrid from './AssetsGrid';
import ChartsGrid from './ChartsGrid';
import MetricsGrid from './MetricsGrid';
import { useData } from '../services/useData';
import AssetModel from '../types/AssetModel';
import KeyValueModel from '../types/KeyValueModel';
import MetricsStateModel from '../types/MetricsStateModel';

function DashboardPage() {
  const dataProvider = useData();

  const [assets, setAssets] = useState<AssetModel[]>([]);
  const [shares, setShares] = useState<KeyValueModel<string, number>[]>([]);
  const [metricsTimeline, setMetricsTimeline] = useState<MetricsStateModel[]>([]);
  const [annualizedReturnTimeline, setAnnualizedReturn] = useState<KeyValueModel<Date, number>[]>([]);
  const [profitAndLossTimeline, setProfitAndLossTimeline] = useState<KeyValueModel<Date, number>[]>([]);

  const processAnnualizedReturnTimeline = (data: MetricsStateModel[]): KeyValueModel<Date, number>[] => {
    let lastValue: number | null = null;

    return data.reduce<KeyValueModel<Date, number>[]>((result, item) => {
      if (item.annualizedReturn !== null || lastValue !== null) {
        const value = item.annualizedReturn ?? lastValue!;

        lastValue = value;

        result.push({ key: new Date(item.timestamp), value: value });
      }

      return result;
    }, []);
  };

  useEffect(() => {
    dataProvider.getAssets().then((result) => {
      if (result !== null) {
        setAssets(result);
        setShares(result.map((asset) => ({ key: asset.ticker, value: asset.share })));
      }
    });
  }, [dataProvider]);

  useEffect(() => {
    dataProvider.getMetricsTimeline().then((result) => {
      if (result !== null) {
        setMetricsTimeline(result);
        setProfitAndLossTimeline(
          result.map((metric) => ({ key: new Date(metric.timestamp), value: metric.profitAndLoss }))
        );
        setAnnualizedReturn(processAnnualizedReturnTimeline(result));
      }
    });
  }, [dataProvider]);

  return (
    <>
      <MetricsGrid timeline={metricsTimeline} />
      <AssetsGrid assets={assets} shares={shares} />
      <ChartsGrid annualizedReturn={annualizedReturnTimeline} profitAndLoss={profitAndLossTimeline} />
    </>
  );
}

export default DashboardPage;
