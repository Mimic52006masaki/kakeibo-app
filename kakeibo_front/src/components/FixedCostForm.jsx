import React from 'react'
import { useState } from 'react'
import { createFixedCost } from '../api/fixedCosts';
import BankAccounts from '../pages/BankAccounts';

export default function FixedCostForm({ bankAccounts, onSuccess }) {
    const [name, setName] = useState("");
    const [budget, setBudget] = useState("");
    const [withdrawalDay, setWithdrawalDay] = useState("");
    const [bankAccountId, setBankAccountId] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        // --- バリデーション強化 ---
        if (!name || !budget || !withdrawalDay || !bankAccountId) {
            alert("すべての項目を入力してください。");
            return;
        }

        const budgetNum = parseInt(budget, 10);
        if (isNaN(budgetNum) || budgetNum < 0) {
            alert("予算は0以上の数値を入力してください。");
            return;
        }

        const dayNum = parseInt(withdrawalDay, 10);
        if (isNaN(dayNum) || dayNum < 1 || dayNum > 31) {
            alert("引落日は1から31の間で入力してください。");
            return;
        }
        // --- ここまで ---

        const data = {
            name,
            budget: budgetNum,
            withdraw_day: dayNum, // キー名を修正
            bank_account_id: parseInt(bankAccountId, 10),
            spent: 0, // キー名を修正
        };

        await createFixedCost(data);
        setName("");
        setBudget("");
        setWithdrawalDay("");
        setBankAccountId("");
        onSuccess();
    };

    return (
        <div className='space-y-6'>
            <form onSubmit={handleSubmit} className='bg-white p-6 rounded-xl shadow-lg border border-gray-200 space-y-4'>
                <h3 className='text-lg font-semibold text-gray-700'>新しい固定費を登録</h3>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4'>
                    <input className='border p-3 rounded-lg' placeholder='項目名' value={name} onChange={(e) => setName(e.target.value)} />
                    <input className='border p-3 rounded-lg' placeholder='予算' type='number' value={budget} onChange={(e) => setBudget(e.target.value)} />
                    <input className='border p-3 rounded-lg' placeholder='引落日(1~31)' type='number' value={withdrawalDay} onChange={(e) => setWithdrawalDay(e.target.value)} />
                    <select className='border p-3 rounded-lg' value={bankAccountId} onChange={(e) => setBankAccountId(e.target.value)}>
                        <option value="">口座を選択</option>
                        {bankAccounts.map((acc) => (
                            <option key={acc.id} value={acc.id}>{acc.name}</option>
                        ))}
                    </select>
                    <button className='bg-green-500 text-white px-3 py-2 rounded'>追加</button>
                </div>
            </form>
        </div>
    )
}
