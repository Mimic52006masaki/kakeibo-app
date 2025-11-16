import React, { useState } from 'react';
import { updateBankAccount, deleteBankAccount } from '../api/bankAccounts';

export default function BankAccountRow({ account, isEditing, onEditClick, onCancelClick, onSaveSuccess, load }) {
    const [formData, setFormData] = useState({ ...account });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
        const dataToUpdate = {
            name: formData.name,
            balance: parseInt(formData.balance, 10),
        };
        await updateBankAccount(account.id, dataToUpdate);
        onSaveSuccess();
    };

    if (isEditing) {
        return (
            // --- 編集モード ---
            <tr>
                <td className="whitespace-nowrap px-3 py-4 text-md font-bold">
                    <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full border-gray-300 rounded-md shadow-sm" />
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-md font-bold">
                    <input type="number" name="balance" value={formData.balance} onChange={handleInputChange} className="w-full border-gray-300 rounded-md shadow-sm" />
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
        <tr>
            <td className="whitespace-nowrap px-3 py-4 text-md font-bold text-gray-900">{account.name}</td>
            <td className="whitespace-nowrap px-3 py-4 text-sm font-bold text-gray-500">¥{account.balance.toLocaleString()}</td>
            <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                <button onClick={onEditClick} className="text-indigo-600 hover:text-indigo-900">編集</button>
                <button
                    onClick={async () => {
                        if (window.confirm(`「${account.name}」を削除しますか？`)) {
                            await deleteBankAccount(account.id);
                            load();
                        }
                    }}
                    className="ml-4 text-red-600 hover:text-red-900"
                >
                    削除
                </button>
            </td>
        </tr>
    );
}
