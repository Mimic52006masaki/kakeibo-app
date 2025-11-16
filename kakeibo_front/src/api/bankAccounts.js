const BASE_URL = "http://localhost:3000/api/bank_accounts";

export async function getBankAccounts() {
    const res = await fetch(BASE_URL);
    return res.json();
}

export async function createBankAccount(data) {
    const res = await fetch(BASE_URL, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({bank_account: data}),
    });
    return res.json();
}

export async function updateBankAccount(id, data) {
    const res = await fetch(`${BASE_URL}/${id}`, {
        method: "PATCH",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({bank_account: data}),
    });
    return res.json();
}

export async function deleteBankAccount(id) {
    await fetch(`${BASE_URL}/${id}`, {method: "DELETE"});
}