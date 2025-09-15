import { useState } from "react";

function ExpensePage() {
  const [expenses, setExpenses] = useState([
    {
       // type
      type: "Internet Renewal",
      category: "Recurring",
      vendor: "ABC ISP",
      dueDate: "2025-09-15",
      amount: "$150",
      status: "Paid",
      notes: "Auto-renew on due date",
      attachedFiles: ["contract_abc.pdf"],
    },
    {
      type: "Pantry Groceries",
      category: "Pantry",
      vendor: "Local Supplier",
      dueDate: "2025-09-01",
      amount: "$200",
      status: "Paid",
      notes: "Monthly snack purchase",
      attachedFiles: ["invoice_local.pdf"],
    },
    {
      type: "Electricity Bill",
      category: "Recurring",
      vendor: "Power Co.",
      dueDate: "2025-09-10",
      amount: "$300",
      status: "Overdue",
      notes: "Late payment charge due",
      attachedFiles: ["electricity_bill.pdf"],
    },
  ]);

  const getStatusBadge = (status) => {
    const classes =
      status === "Paid"
        ? "bg-green-100 text-green-700"
        : status === "Overdue"
        ? "bg-red-100 text-red-700"
        : "bg-yellow-100 text-yellow-700";
    return (
      <span className={`px-3 py-1 rounded-full text-sm ${classes}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Expense Tracking</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
          <thead className="bg-gray-100 text-gray-600 text-sm font-medium uppercase">
            <tr>
              <th className="p-3 text-left">Type</th>
              <th className="p-3 text-left">Category</th>
              <th className="p-3 text-left">Vendor</th>
              <th className="p-3 text-left">Due Date</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Notes</th>
              <th className="p-3 text-left">Files</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {expenses.map((exp, i) => (
              <tr key={i} className="border-t hover:bg-gray-50">
                <td className="p-3">{exp.type}</td>
                <td className="p-3">{exp.category}</td>
                <td className="p-3">{exp.vendor}</td>
                <td className="p-3">{exp.dueDate}</td>
                <td className="p-3">{exp.amount}</td>
                <td className="p-3">{getStatusBadge(exp.status)}</td>
                <td className="p-3">{exp.notes}</td>
                <td className="p-3">
                  {exp.attachedFiles.map((file, j) => (
                    <a
                      key={j}
                      href="#"
                      className="text-blue-600 hover:underline"
                    >
                      {file}
                    </a>
                  ))}
                </td>
                <td className="p-3">
                  {exp.status === "Pending" ? (
                    <button
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                      onClick={() => alert("Manager approval workflow triggered")}
                    >
                      Approve Payment
                    </button>
                  ) : (
                    <span className="text-green-600 font-medium">Approved</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ExpensePage;
