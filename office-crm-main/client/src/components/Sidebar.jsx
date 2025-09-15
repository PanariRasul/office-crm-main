import React from "react";

export default function Sidebar({ page, setPage }) {
  const items = [
    { key: "dashboard", label: "Dashboard" },
    { key: "expenses", label: "Expenses" },
    { key: "approvals", label: "Approvals" },
    { key: "vendors", label: "Vendors" },
    { key: "inventory", label: "Inventory" },
    { key: "maintenance", label: "Maintenance" },
    { key: "reports", label: "Reports" },
  ];

  return (
    <aside className="w-64 bg-gray-50 p-4 border-r h-screen">
      <nav className="flex flex-col gap-2">
        {items.map((it) => (
          <button
            key={it.key}
            onClick={() => setPage(it.key)}
            className={`text-left p-2 rounded ${page === it.key ? "bg-indigo-100 font-medium" : ""}`}
          >
            {it.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}
