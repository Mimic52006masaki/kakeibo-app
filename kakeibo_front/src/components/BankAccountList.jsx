import React, { useState } from 'react';
import BankAccountRow from './BankAccountRow';

export default function BankAccountList({ accounts, load }) {
    const [editingId, setEditingId] = useState(null);

    return (
        <div className="mt-6 bg-white shadow-lg rounded-lg">
            <div className="px-4 py-5 sm:px-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900">
                    銀行口座一覧
                </h3>
            </div>
            <div className="border-t border-gray-200 overflow-auto max-h-[60vh]">
                <div className="inline-block min-w-full align-middle">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-blue-200 sticky top-0 z-10">
                            <tr>
                                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">銀行名</th>
                                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">残高</th>
                                <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                                    <span className="sr-only">操作</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white">
                            {accounts.map((account) => (
                                <BankAccountRow
                                    key={account.id}
                                    account={account}
                                    isEditing={editingId === account.id}
                                    onEditClick={() => setEditingId(account.id)}
                                    onCancelClick={() => setEditingId(null)}
                                    onSaveSuccess={() => {
                                        setEditingId(null);
                                        load();
                                    }}
                                    load={load}
                                />
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
