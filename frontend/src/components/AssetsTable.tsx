import { formatMoneyFull } from '../helpers/MoneyFormatter';
import AssetModel from '../types/AssetModel';

interface Props {
  assets: AssetModel[];
}

function AssetsTable({ assets }: Props) {
  return (
    <>
      <section className="panel assets-panel">
        <div className="panel-heading">
          <div>
            <h2>Assets</h2>
            <p className="panel-subtitle">The list of assets in the portfolio</p>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Ticker</th>
                <th>Amount</th>
                <th>Market Price</th>
                <th>Buy Price (AVG)</th>
                <th>Total Investments</th>
                <th>Total Holdings</th>
                <th>Profit & Loss</th>
                <th>ROI</th>
              </tr>
            </thead>
            <tbody>
              {assets.map((asset) => {
                const returnOfInvestmentClass =
                  asset.returnOfInvestments < 0
                    ? 'negative-value'
                    : asset.returnOfInvestments > 0
                      ? 'positive-value'
                      : '';
                const profitAndLossClass =
                  asset.profitAndLoss < 0 ? 'negative-value' : asset.profitAndLoss > 0 ? 'positive-value' : '';
                return (
                  <tr key={asset.ticker}>
                    <td>{asset.ticker}</td>
                    <td>{asset.amount}</td>
                    <td>{formatMoneyFull(asset.marketPrice)}</td>
                    <td>{formatMoneyFull(asset.averageBuyPrice)}</td>
                    <td>{formatMoneyFull(asset.totalInvestments)}</td>
                    <td>{formatMoneyFull(asset.totalHoldings)}</td>
                    <td className={profitAndLossClass}>{formatMoneyFull(asset.profitAndLoss)}</td>
                    <td className={returnOfInvestmentClass}>{(asset.returnOfInvestments * 100).toFixed(2)}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {assets.length === 0 && <div className="empty-state">Assets are not found.</div>}
        </div>
      </section>
    </>
  );
}

export default AssetsTable;
