import React, { useState } from "react";

export default function MaintenancePage({ requests, onCreate, onUpdate }) {
    const [form, setForm] = useState({ title: "", description: "", assignedTo: "", priority: "Medium" });

    return (
        <div>
            <h3 className="font-medium mb-2">Maintenance Requests</h3>
            <div className="grid grid-cols-2 gap-3">
                <div className="bg-white p-3 rounded shadow">
                    <h4 className="font-medium">Create Request</h4>
                    <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="border p-2 rounded w-full my-2" />
                    <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="border p-2 rounded w-full my-2" />
                    <input placeholder="Assign to" value={form.assignedTo} onChange={(e) => setForm({ ...form, assignedTo: e.target.value })} className="border p-2 rounded w-full my-2" />
                    <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} className="border p-2 rounded w-full my-2">
                        <option>Low</option><option>Medium</option><option>High</option>
                    </select>
                    <button onClick={() => { if (!form.title) return alert("Title required"); onCreate({ ...form, id: Math.random().toString(36).slice(2, 9), status: "Open", createdAt: new Date().toISOString() }); setForm({ title: "", description: "", assignedTo: "", priority: "Medium" }); }} className="px-3 py-1 bg-indigo-600 text-white rounded">Create</button>
                </div>

                <div>
                    {requests.map((r) => (
                        <div key={r.id} className="p-3 bg-white rounded shadow mb-2 flex justify-between">
                            <div>
                                <div className="font-medium">{r.title} <span className="text-xs text-gray-500">• {r.priority}</span></div>
                                <div className="text-sm text-gray-600">{r.description}</div>
                                <div className="text-sm text-gray-500">Assigned: {r.assignedTo} • {r.status}</div>
                            </div>
                            <div className="flex flex-col gap-1">
                                <button onClick={() => onUpdate(r.id, { status: "In-Progress" })} className="px-2 py-1 border rounded">Start</button>
                                <button onClick={() => onUpdate(r.id, { status: "Completed" })} className="px-2 py-1 border rounded">Complete</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
