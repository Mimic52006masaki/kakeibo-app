import { useMemo } from 'react';
import { formatCurrency } from '../utils/formatCurrency';
import { Landmark } from 'lucide-react';

export default function Dashboard({ bankAccounts, fixedCosts }) {
  const totalBalance = useMemo(
    () => bankAccounts.reduce((sum, acc) => sum + acc.balance, 0),
    [bankAccounts]
  );

  const totalBudget = useMemo(
    () => fixedCosts.reduce((sum, cost) => sum + cost.budget, 0),
    [fixedCosts]
  );

  // is_paidがtrueの固定費のみを合計
  const totalSpent = useMemo(
    () => fixedCosts.filter(cost => cost.is_paid).reduce((sum, cost) => sum + cost.budget, 0),
    [fixedCosts]
  );

  const spentPercentage = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;
  const unpaid = totalBudget - totalSpent;

  return (
    <div className="relative min-h-[80vh] flex flex-col items-center justify-center p-6">
      {/* 背景の装飾 (Home.jsxと似たスタイル) */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-2000"></div>

      <div className="relative z-10 w-full max-w-4xl space-y-8">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-center">
          <span className="bg-gradient-to-br from-indigo-600 to-purple-500 bg-clip-text text-transparent">
            ダッシュボード
          </span>
        </h2>

        {/* 総資産サマリー */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 transform hover:scale-105 transition-transform duration-300">
          <h3 className="text-lg font-semibold text-gray-500 mb-2">総資産（全口座合計）</h3>
          <p className="text-4xl font-extrabold text-indigo-600">
            {formatCurrency(totalBalance)}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 固定費サマリー */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 transform hover:scale-105 transition-transform duration-300">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">今月の固定費</h3>
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-3xl font-bold text-gray-800">
                支払済: {formatCurrency(totalSpent)}
              </span>
              <span className="text-xl font-medium text-gray-600">
                未払い: {formatCurrency(unpaid)}
              </span>
            </div>
            <p className="text-lg text-gray-500 mb-4">
              合計予算: {formatCurrency(totalBudget)}
            </p>
            {/* プログレスバー */}
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <div
                className={`h-4 rounded-full transition-all duration-500 ${spentPercentage > 100 ? 'bg-red-500' : 'bg-green-500'}`}
                style={{ width: `${Math.min(spentPercentage, 100)}%` }}
              ></div>
            </div>
            {spentPercentage > 100 && (
              <p className="text-red-600 text-sm mt-2 font-medium">
                予算を {formatCurrency(totalSpent - totalBudget)} オーバーしています！
              </p>
            )}
          </div>

          {/* 銀行口座別サマリー */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 transform hover:scale-105 transition-transform duration-300">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">銀行口座別残高</h3>
            <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
              {bankAccounts.length > 0 ? (
                bankAccounts.map((acc) => (
                  <div key={acc.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                    <span className="font-medium text-gray-700 flex items-center">
                      <Landmark className="w-4 h-4 mr-2 text-gray-500" />
                      {acc.name}
                    </span>
                    <span className="font-bold text-gray-900">
                      {formatCurrency(acc.balance)}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-sm">登録済みの銀行口座がありません。</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}