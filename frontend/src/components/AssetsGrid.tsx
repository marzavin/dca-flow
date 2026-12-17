import AllocationChart from './AllocationChart';
import AssetsTable from './AssetsTable';
import AssetModel from '../types/AssetModel';
import KeyValueModel from '../types/KeyValueModel';

import './AssetsGrid.less';

interface Props {
  assets: AssetModel[];
  shares: KeyValueModel<string, number>[];
}

function AssetsGrid({ assets, shares }: Props) {
  return (
    <div className="assets-grid">
      <AllocationChart shares={shares} />
      <AssetsTable assets={assets} />
    </div>
  );
}

export default AssetsGrid;
