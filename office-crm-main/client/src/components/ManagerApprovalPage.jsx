import { useState } from "react";

function ManagerApprovalPage() {
  const [expenses, setExpenses] = useState([
    {
      type: "Internet Renewal",
      category: "Recurring",
      vendor: "ABC ISP",
      dueDate: "2025-09-15",
      amount: "$150",
      status: "Pending Approval",
      managerApproval: false,
      attachedFiles: ["contract_abc.pdf"],
    },
    {
      type: "Electricity Bill",
      category: "Recurring",
      vendor: "Power Co.",
      dueDate: "2025-09-10",
      amount: "$300",
      status: "Pending Approval",
      managerApproval: false,
      attachedFiles: ["electricity_bill.pdf"],
    },
  ]);

  const handleManagerApprove = (index) => {
    const updatedExpenses = [...expenses];
    updatedExpenses[index].managerApproval = true;
    updatedExpenses[index].status = "Manager Approved";
    setExpenses(updatedExpenses);
    alert("Expense approved by manager.");
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Manager Approval Workflow</h2>
      
      <table className="min-w-full bg-white shadow rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3">Type</th>
            <th className="p-3">Category</th>
            <th className="p-3">Vendor</th>
            <th className="p-3">Due Date</th>
            <th className="p-3">Amount</th>
            <th className="p-3">Status</th>
            <th className="p-3">Files</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((exp, i) => (
            <tr key={i} className="border-t">
              <td className="p-3">{exp.type}</td>
              <td className="p-3">{exp.category}</td>
              <td className="p-3">{exp.vendor}</td>
              <td className="p-3">{exp.dueDate}</td>
              <td className="p-3">{exp.amount}</td>
              <td className="p-3">{exp.status}</td>
              <td className="p-3">
                {exp.attachedFiles.map((file, j) => (
                  <span key={j} className="text-blue-600">{file}</span>
                ))}
              </td>
              <td className="p-3">
                {!exp.managerApproval && (
                  <button
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                    onClick={() => handleManagerApprove(i)}
                  >
                    Approve Expense
                  </button>
                )}
                {exp.managerApproval && (
                  <span className="text-green-600">Manager Approved</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ManagerApprovalPage;
