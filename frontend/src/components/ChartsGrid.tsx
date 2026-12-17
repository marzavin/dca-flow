import AnnualizedReturnChart from './AnnualizedReturnChart';
import ProfitAndLossChart from './ProfitAndLossChart';
import KeyValueModel from '../types/KeyValueModel';
import './ChartsGrid.less';

interface Props {
  profitAndLoss: KeyValueModel<Date, number>[];
  annualizedReturn: KeyValueModel<Date, number>[];
}

function ChartsGrid({ profitAndLoss, annualizedReturn }: Props) {
  return (
    <div className="charts-grid">
      <ProfitAndLossChart profitAndLoss={profitAndLoss} />
      <AnnualizedReturnChart annualizedReturn={annualizedReturn} />
    </div>
  );
}

export default ChartsGrid;
