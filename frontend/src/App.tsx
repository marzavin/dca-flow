import { BrowserRouter, Route, Routes } from 'react-router';

import './App.less';
import DashboardPage from './components/DashboardPage';
import Layout from './components/Layout';
import TransactionsPage from './components/TransactionsPage';

function App() {
  /*
1) Allocation legend
2) Top bar and Welcome components
4) Metrics SVG
7) Add transaction form
8) Correct icons
9) Correct date parsing
*/
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<DashboardPage />} />
          <Route path="transactions" element={<TransactionsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
