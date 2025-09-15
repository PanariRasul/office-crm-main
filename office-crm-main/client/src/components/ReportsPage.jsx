import React from "react";

export default function ReportsPage({ expenses, vendors, inventory }) {
    const totals = expenses.reduce((acc, e) => { acc[e.type] = (acc[e.type] || 0) + Number(e.amount || 0); return acc; }, {});
    const totalAmount = expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
    const today = new Date().toISOString().slice(0, 10);

    const upcoming = expenses.filter(e => {
        const d = new Date(e.dueDate);
        const diff = Math.ceil((d - new Date(today)) / (1000 * 60 * 60 * 24));
        return diff >= 0 && diff <= 30;
    });

    return (
        <div>
            <h3 className="font-medium mb-2">Reports & Analytics</h3>

            <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-3 rounded shadow">
                    <h4 className="font-medium">Expense Summary</h4>
                    <div className="text-sm mt-2">Total (sample): ${totalAmount}</div>
                    <ul className="list-disc ml-5 mt-2">
                        {Object.entries(totals).map(([k, v]) => <li key={k}>{k}: ${v}</li>)}
                    </ul>
                </div>

                <div className="bg-white p-3 rounded shadow">
                    <h4 className="font-medium">Upcoming Renewals (30 days)</h4>
                    {upcoming.length === 0 ? <div className="text-sm text-gray-500">No renewals</div> : upcoming.map(u => <div key={u.id} className="text-sm">{u.type} • {u.dueDate} • ${u.amount}</div>)}
                </div>
            </div>
        </div>
    );
}
