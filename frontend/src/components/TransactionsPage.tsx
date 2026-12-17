import { useEffect, useState } from 'react';

import TransactionsTable from './TransactionsTable';
import { useData } from '../services/useData';
import TransactionModel from '../types/TransactionModel';

function TransactionsPage() {
  const dataProvider = useData();

  const [transactions, setTransactions] = useState<TransactionModel[]>([]);

  useEffect(() => {
    dataProvider.getTransactions().then((result) => {
      if (result !== null) {
        setTransactions(result);
      }
    });
  }, [dataProvider]);

  return (
    <>
      <TransactionsTable transactions={transactions} />
    </>
  );
}

export default TransactionsPage;
