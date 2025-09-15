import React, { useEffect, useState } from "react";

export default function VendorList({ vendors, onAdd, onDelete, onUpdate }) {
    const [edit, setEdit] = useState(null);
    const [form, setForm] = useState({ name: "", category: "", contact: "", phone: "", contract: "", notes: "" });

    useEffect(() => {
        if (edit) setForm(edit);
        else setForm({ name: "", category: "", contact: "", phone: "", contract: "", notes: "" });
    }, [edit]);

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
                {vendors.map((v) => (
                    <div key={v.id} className="p-2 bg-white rounded shadow flex items-center justify-between">
                        <div>
                            <div className="font-medium">{v.name}</div>
                            <div className="text-sm text-gray-500">{v.category} • {v.contract}</div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <button onClick={() => setEdit(v)} className="text-sm border px-2 rounded">Edit</button>
                            <button onClick={() => { if (confirm("Delete vendor?")) onDelete(v.id); }} className="text-sm border px-2 rounded">Delete</button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-white p-3 rounded shadow">
                <h3 className="font-medium mb-2">{edit ? "Edit Vendor" : "Add Vendor"}</h3>
                <div className="grid grid-cols-2 gap-2">
                    <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border p-2 rounded" />
                    <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="border p-2 rounded" />
                    <input placeholder="Contact email" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} className="border p-2 rounded" />
                    <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="border p-2 rounded" />
                    <input placeholder="Contract" value={form.contract} onChange={(e) => setForm({ ...form, contract: e.target.value })} className="border p-2 rounded" />
                    <input placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="border p-2 rounded" />
                    <div className="col-span-2 flex gap-2">
                        <button onClick={() => {
                            if (!form.name) return alert("Vendor name required");
                            if (edit) { onUpdate(form); setEdit(null); } else { onAdd(form); }
                        }} className="px-3 py-1 bg-indigo-600 text-white rounded">
                            {edit ? "Update" : "Add"}
                        </button>
                        {edit && <button onClick={() => setEdit(null)} className="px-3 py-1 border rounded">Cancel</button>}
                    </div>
                </div>
            </div>
        </div>
    );
}
