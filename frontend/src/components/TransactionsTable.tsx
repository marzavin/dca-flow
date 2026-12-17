import { formatDateTime } from '../helpers/DateFormatter';
import { formatMoneyFull } from '../helpers/MoneyFormatter';
import TransactionModel from '../types/TransactionModel';
import TransactionType from '../types/TransactionType';

interface Props {
  transactions: TransactionModel[];
}

function TransactionsTable({ transactions }: Props) {
  const transactionTypeMeta = {
    [TransactionType.Buy]: { label: 'Buy', className: 'positive-value' },
    [TransactionType.Sell]: { label: 'Sell', className: 'negative-value' },
    [TransactionType.TransferIn]: { label: 'Deposit', className: 'positive-value' },
    [TransactionType.TransferOut]: { label: 'Withdraw', className: 'negative-value' }
  };

  const formatCostLabel = (transaction: TransactionModel): string => {
    if (transaction.type === TransactionType.Buy || transaction.type === TransactionType.Sell) {
      return formatMoneyFull(transaction.cost);
    } else {
      return '-';
    }
  };

  return (
    <>
      <section className="panel transactions-panel">
        <div className="panel-heading">
          <div>
            <h2>Transactions</h2>
            <p className="panel-subtitle">The list of transactions in the portfolio</p>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Ticker</th>
                <th>Cost </th>
                <th>Amount</th>
                <th>Type</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => {
                return (
                  <tr key={transaction.id}>
                    <td>{transaction.ticker}</td>
                    <td>{formatCostLabel(transaction)}</td>
                    <td>{transaction.amount}</td>
                    <td className={transactionTypeMeta[transaction.type].className}>
                      {transactionTypeMeta[transaction.type].label}
                    </td>
                    <td>{formatDateTime(new Date(transaction.timestamp))}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {transactions.length === 0 && <div className="empty-state">Transactions are not found.</div>}
        </div>
      </section>
    </>
  );
}

export default TransactionsTable;
