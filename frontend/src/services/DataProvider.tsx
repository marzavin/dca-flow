import axios from 'axios';
import { toast } from 'react-toastify';

import { DataContext, IDataProvider } from './DataContext';
import AssetModel from '../types/AssetModel';
import CoinModel from '../types/CoinModel';
import MetricsStateModel from '../types/MetricsStateModel';
import TransactionModel from '../types/TransactionModel';

const createDataProvider = (): IDataProvider => {
  //const baseUrl = window.location.origin;
  const baseUrl = 'http://localhost:5500';
  const axiosInstance = axios.create();
  const serverErrorText = 'An error occurred during execution your request.';

  return {
    async addTransaction(model: TransactionModel): Promise<void> {
      return axiosInstance.post(`${baseUrl}/api/transactions`, model).then(
        function () {
          return;
        },
        function (error) {
          console.log(error);
          toast.error(serverErrorText);
          return;
        }
      );
    },
    async getTransactions(): Promise<TransactionModel[]> {
      return axiosInstance.get<TransactionModel[]>(`${baseUrl}/api/transactions`).then(
        function (response) {
          return response.data;
        },
        function (error) {
          console.log(error);
          toast.error(serverErrorText);
          return [];
        }
      );
    },
    async getAssets(): Promise<AssetModel[]> {
      return axiosInstance.get<AssetModel[]>(`${baseUrl}/api/assets`).then(
        function (response) {
          return response.data;
        },
        function (error) {
          console.log(error);
          toast.error(serverErrorText);
          return [];
        }
      );
    },
    async getMetricsTimeline(): Promise<MetricsStateModel[]> {
      return axiosInstance.get<MetricsStateModel[]>(`${baseUrl}/api/metrics`).then(
        function (response) {
          return response.data;
        },
        function (error) {
          console.log(error);
          toast.error(serverErrorText);
          return [];
        }
      );
    },
    async getSupportedCoins(): Promise<CoinModel[]> {
      return axiosInstance.get<CoinModel[]>(`${baseUrl}/api/coins`).then(
        function (response) {
          return response.data;
        },
        function (error) {
          console.log(error);
          toast.error(serverErrorText);
          return [];
        }
      );
    }
  };
};

const DataProvider = ({ children }: { children: React.ReactNode }) => {
  const dataProvider = createDataProvider();
  return <DataContext.Provider value={dataProvider}>{children}</DataContext.Provider>;
};

export default DataProvider;
