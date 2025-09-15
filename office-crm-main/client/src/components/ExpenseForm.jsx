import React, { useEffect, useRef, useState } from "react";

export default function ExpenseForm({ vendors, onSave, initial }) {
    const defaultForm = { id: null, type: "", vendorId: vendors[0]?.id ?? null, dueDate: new Date().toISOString().slice(0, 10), amount: 0, notes: "", attachments: [] };
    const [form, setForm] = useState(initial ?? defaultForm);
    const fileRef = useRef();

    useEffect(() => setForm(initial ?? defaultForm), [initial, vendors]);

    function handleFile(e) {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            setForm((p) => ({ ...p, attachments: [...(p.attachments || []), { name: file.name, data: reader.result }] }));
            fileRef.current.value = null;
        };
        reader.readAsDataURL(file);
    }

    function submit(e) {
        e.preventDefault();
        if (!form.type) return alert("Please enter expense type");
        onSave(form);
        setForm(defaultForm);
    }

    return (
        <form onSubmit={submit} className="bg-white p-4 rounded shadow">
            <div className="grid grid-cols-2 gap-2">
                <input value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} placeholder="Expense type" className="border p-2 rounded" />
                <select value={form.vendorId} onChange={(e) => setForm({ ...form, vendorId: Number(e.target.value) })} className="border p-2 rounded">
                    {vendors.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
                </select>

                <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} className="border p-2 rounded" />
                <input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })} className="border p-2 rounded" />

                <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Notes" className="border p-2 rounded col-span-2" />

                <div className="col-span-2 flex items-center gap-2">
                    <input ref={fileRef} type="file" onChange={handleFile} />
                    <button type="submit" className="px-3 py-1 bg-indigo-600 text-white rounded">Save</button>
                </div>
            </div>

            {form.attachments && form.attachments.length > 0 && (
                <div className="text-sm mt-2">
                    Attachments:
                    <ul className="list-disc ml-5">
                        {form.attachments.map((a, i) => <li key={i}>{a.name}</li>)}
                    </ul>
                </div>
            )}
        </form>
    );
}
