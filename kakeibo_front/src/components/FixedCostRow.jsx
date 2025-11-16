import React, { useState } from 'react';
import { updateFixedCost, deleteFixedCost, payFixedCost, unpayFixedCost } from '../api/fixedCosts';

export default function FixedCostRow({ cost, bankAccounts, isEditing, onEditClick, onCancelClick, onSaveSuccess, loadCosts }) {
    const [formData, setFormData] = useState({ ...cost });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
        const dataToUpdate = {
            name: formData.name,
            budget: parseInt(formData.budget, 10),
            withdraw_day: parseInt(formData.withdraw_day, 10),
            bank_account_id: parseInt(formData.bank_account_id, 10),
        };
        await updateFixedCost(cost.id, dataToUpdate);
        onSaveSuccess();
    };

    const handleTogglePay = async () => {
        if (cost.is_paid) {
            // 支払い済みの場合、取り消し
            if (window.confirm(`「${cost.name}」の支払いを取り消しますか？（口座に¥${cost.budget.toLocaleString()}が戻ります）`)) {
                await unpayFixedCost(cost.id);
                loadCosts();
            }
        } else {
            // 未払いの場合、支払い実行
            if (window.confirm(`「${cost.name}」の支払い（¥${cost.budget.toLocaleString()}）を実行しますか？`)) {
                await payFixedCost(cost.id);
                loadCosts();
            }
        }
    };

    if (isEditing) {
        return (
            // --- 編集モード ---
            <tr className="bg-yellow-50">
                <td className="whitespace-nowrap px-3 py-4 text-sm">
                    <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full border-gray-300 rounded-md shadow-sm" />
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm">
                    <input type="number" name="budget" value={formData.budget} onChange={handleInputChange} className="w-full border-gray-300 rounded-md shadow-sm" />
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm">
                    <input type="number" name="withdraw_day" value={formData.withdraw_day} onChange={handleInputChange} className="w-full border-gray-300 rounded-md shadow-sm" />
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm">
                    <select name="bank_account_id" value={formData.bank_account_id} onChange={handleInputChange} className="w-full border-gray-300 rounded-md shadow-sm">
                        {bankAccounts.map(acc => (
                            <option key={acc.id} value={acc.id}>{acc.name}</option>
                        ))}
                    </select>
                </td>
                <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                    <button onClick={handleSave} className="text-indigo-600 hover:text-indigo-900">保存</button>
                    <button onClick={onCancelClick} className="ml-4 text-gray-600 hover:text-gray-900">キャンセル</button>
                </td>
            </tr>
        );
    }

    return (
        // --- 表示モード ---
        <tr className={cost.is_paid ? 'bg-gray-300' : 'bg-white'}>
            <td className="whitespace-nowrap px-3 py-4 text-sm font-medium text-gray-900">{cost.name}</td>
            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">¥{cost.budget.toLocaleString()}</td>
            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{cost.withdraw_day} 日</td>
            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{cost.bank_account?.name ?? "未設定"}</td>
            <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                <button
                    onClick={handleTogglePay}
                    className={`font-medium ${cost.is_paid ? 'text-gray-600 hover:text-gray-900' : 'text-green-600 hover:text-green-900'}`}
                >
                    {cost.is_paid ? '支払い取消' : '支出'}
                </button>
                {!cost.is_paid && (
                    <>
                        <button onClick={onEditClick} className="ml-4 text-indigo-600 hover:text-indigo-900">編集</button>
                        <button
                            onClick={async () => {
                                if (window.confirm(`「${cost.name}」を削除しますか？`)) {
                                    await deleteFixedCost(cost.id);
                                    loadCosts();
                                }
                            }}
                            className="ml-4 text-red-600 hover:text-red-900"
                        >
                            削除
                        </button>
                    </>
                )}
            </td>
        </tr>
    );
}
