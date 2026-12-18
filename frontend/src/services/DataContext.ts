import { createContext } from 'react';

import AssetModel from '../types/AssetModel';
import CoinModel from '../types/CoinModel';
import MetricsStateModel from '../types/MetricsStateModel';
import TransactionModel from '../types/TransactionModel';

export interface IDataProvider {
  addTransaction(model: TransactionModel): Promise<void>;
  getTransactions(): Promise<TransactionModel[]>;
  getAssets(): Promise<AssetModel[]>;
  getMetricsTimeline(): Promise<MetricsStateModel[]>;
  getSupportedCoins(): Promise<CoinModel[]>;
}

export const DataContext = createContext<IDataProvider | undefined>(undefined);
