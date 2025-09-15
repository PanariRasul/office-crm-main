import React from "react";

export default function ExpenseList({ expenses }) {
    return (
        <div className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Expense Tracking</h2>
            <table className="w-full border-collapse">
                <thead>
                    <tr className="bg-gray-100 text-left">
                        <th className="p-3">Type</th>
                        <th className="p-3">Vendor</th>
                        <th className="p-3">Due Date</th>
                        <th className="p-3">Amount</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">Notes</th>
                    </tr>
                </thead>
                <tbody>
                    {expenses.map((exp) => (
                        <tr key={exp.id} className="border-b hover:bg-gray-50">
                            <td className="p-3">{exp.type}</td>
                            <td className="p-3">{exp.vendor}</td>
                            <td className="p-3">{exp.dueDate}</td>
                            <td className="p-3">${exp.amount}</td>
                            <td className={`p-3 font-semibold ${exp.status === "Paid"
                                    ? "text-green-600"
                                    : exp.status === "Overdue"
                                        ? "text-red-600"
                                        : "text-yellow-600"
                                }`}>
                                {exp.status}
                            </td>
                            <td className="p-3">{exp.notes}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
