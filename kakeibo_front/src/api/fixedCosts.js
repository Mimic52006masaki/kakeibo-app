const BASE_URL = "http://localhost:3000/api/fixed_costs";

export async function getFixedCosts() {
    const res = await fetch(BASE_URL);
    return res.json();
}

export async function createFixedCost(data) {
    const res = await fetch(BASE_URL, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({fixed_cost: data}),
    });
    return res.json();
}

export async function updateFixedCost(id, data) {
    const res = await fetch(`${BASE_URL}/${id}`, {
        method: "PATCH",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({fixed_cost: data}),
    });
    return res.json();
}

export async function deleteFixedCost(id) {
    await fetch(`${BASE_URL}/${id}`, {method: "DELETE"});
}

export async function payFixedCost(id) {
    const res = await fetch(`${BASE_URL}/${id}/pay`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
    });
    return res.json();
}

export async function unpayFixedCost(id) {
    const res = await fetch(`${BASE_URL}/${id}/unpay`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
    });
    return res.json();
}
