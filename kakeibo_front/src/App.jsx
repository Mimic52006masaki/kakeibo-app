import { useState, useEffect } from "react";
import { NavLink, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import BankAccounts from "./pages/BankAccounts";
import FixedCosts from "./pages/FixedCosts";
import { Home as HomeIcon, Landmark, Receipt, Wallet } from "lucide-react";
import { getBankAccounts } from "./api/bankAccounts";
import { getFixedCosts } from "./api/fixedCosts";

const NavItem = ({ to, icon: Icon, children }) => {
  const baseClasses = "flex items-center px-4 py-2 text-gray-700 rounded-lg";
  const activeClasses = "bg-indigo-100 text-indigo-700";
  const inactiveClasses = "hover:bg-gray-100";

  return (
    <li>
      <NavLink
        to={to}
        className={({ isActive }) =>
          `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
        }
      >
        <Icon className="w-5 h-5 mr-3" />
        {children}
      </NavLink>
    </li>
  );
};

function App() {
  const [bankAccounts, setBankAccounts] = useState([]);
  const [fixedCosts, setFixedCosts] = useState([]);

  const loadData = async () => {
    const accountsData = await getBankAccounts();
    setBankAccounts(accountsData);
    const costsData = await getFixedCosts();
    setFixedCosts(costsData);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      <aside className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-gray-200">
        <div className="p-4">
          <h1 className="text-2xl font-bold text-indigo-600 flex items-center">
            <Wallet className="mr-2" />
            家計簿アプリ
          </h1>
        </div>
        <nav>
          <ul className="flex flex-row md:flex-col p-2 md:p-4 space-x-2 md:space-x-0 md:space-y-2">
            <NavItem to="/" icon={HomeIcon}>
              ダッシュボード
            </NavItem>
            <NavItem to="/bank-accounts" icon={Landmark}>
              銀行口座
            </NavItem>
            <NavItem to="/fixed-costs" icon={Receipt}>
              固定費
            </NavItem>
          </ul>
        </nav>
      </aside>

      <main className="flex-1 p-6">
        <Routes>
          <Route path="/" element={<Dashboard bankAccounts={bankAccounts} fixedCosts={fixedCosts} />} />
          <Route path="/bank-accounts" element={<BankAccounts accounts={bankAccounts} load={loadData} />} />
          <Route path="/fixed-costs" element={<FixedCosts costs={fixedCosts} bankAccounts={bankAccounts} loadCosts={loadData} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
