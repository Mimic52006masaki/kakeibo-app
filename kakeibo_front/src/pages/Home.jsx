

import { useEffect, useState } from "react";
import { getBankAccounts } from "../api/bankAccounts";


export default function Home() {
    const [totalBalance, setTotalBalance] = useState(0);

    useEffect(() => {
        const loadTotalBalance = async () => {
            const accounts = await getBankAccounts();
            const total = accounts.reduce((sum, account) => sum + account.balance, 0);
            console.log(total);
            setTotalBalance(total);
        }
        loadTotalBalance();
    }, [])

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">家計管理アプリ</h1>

            <div className="p-6 bg-white shadow-lg border border-gray-200 rounded-xl">
                <h3 className="text-lg font-semibold text-gray-500 mb-2">総資産(全口座合計)</h3>
                <p className="text-4xl font-extrabold text-indigo-600 mt-2">
                    ¥{totalBalance.toLocaleString()}
                </p>
            </div>
            <div className="p-6 bg-white shadow-lg border border-gray-200 rounded-xl">
                <h3 className="text-lg font-semibold text-gray-500 mb-2">固定費(全口座合計)</h3>
                <p className="text-4xl font-extrabold text-indigo-600 mt-2">
                    ¥{totalBalance.toLocaleString()}
                </p>
            </div>

            
        </div>
    )
}
