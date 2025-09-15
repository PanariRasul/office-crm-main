import React from "react";

export default function Header() {
  return (
    <header className="bg-indigo-600 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-2xl font-bold">Office Maintenance CRM</h1>
        <nav className="flex space-x-6">
          <a href="/dashboard" className="hover:text-gray-200">Dashboard</a>
          <a href="/expenses" className="hover:text-gray-200">Expenses</a>
          <a href="/vendors" className="hover:text-gray-200">Vendors</a>
        </nav>
      </div>
    </header>
  );
}
