import React from 'react'
import { useState } from 'react'
import { createBankAccount } from '../api/bankAccounts';

export default function BankAccountForm({ onSuccess }) {
    const [name, setName] = useState("");
    const [balance, setBalance] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        await createBankAccount({ name, balance })
        setName("");
        setBalance("");
        onSuccess();
    };

    return (
        <form onSubmit={handleSubmit} className='p-4 bg-white rounded-lg shadow-md space-y-3'>
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">銀行名</label>
                <input
                    id="name"
                    className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm'
                    placeholder='例: ○○銀行'
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </div>
            <div>
                <label htmlFor="balance" className="block text-sm font-medium text-gray-700">初期残高</label>
                <input
                    id="balance"
                    type="number"
                    className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm'
                    placeholder='例: 100000'
                    value={balance}
                    onChange={(e) => setBalance(e.target.value)}
                />
            </div>
            <div className="text-right">
                <button type="submit" className='inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'>
                    追加
                </button>
            </div>
        </form>
    )
}
