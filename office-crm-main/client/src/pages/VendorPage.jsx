import { useState } from "react";

function VendorPage() {
  const [vendors] = useState([
    { name: "ABC ISP", contact: "123-456-7890", service: "Internet" },
    { name: "Local Supplier", contact: "987-654-3210", service: "Pantry" },
    { name: "Power Co.", contact: "555-222-3333", service: "Electricity" },
  ]);

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Vendor Management</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vendors.map((vendor, i) => (
          <div
            key={i}
            className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-gray-800">{vendor.name}</h3>
            <p className="text-gray-600 mt-2">Service: {vendor.service}</p>
            <p className="text-gray-600">Contact: {vendor.contact}</p>
            <button className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default VendorPage;
