import React from "react";

export default function InventoryPage({ inventory, onAdjustQty, onReorder }) {
    return (
        <div>
            <h3 className="font-medium mb-2">Inventory & Supplies</h3>
            <div className="grid grid-cols-3 gap-3">
                {inventory.map((it) => (
                    <div key={it.id} className="p-3 bg-white rounded shadow">
                        <div className="font-medium">{it.name}</div>
                        <div className="text-sm text-gray-600">Qty: {it.qty} {it.unit}</div>
                        <div className="text-sm text-gray-500">Reorder at: {it.reorderPoint}</div>
                        <div className="mt-2 flex gap-2">
                            <button onClick={() => onAdjustQty(it.id, -1)} className="px-2 py-1 border rounded">-1</button>
                            <button onClick={() => onAdjustQty(it.id, 1)} className="px-2 py-1 border rounded">+1</button>
                            {it.qty <= it.reorderPoint && <button onClick={() => onReorder(it.id)} className="px-2 py-1 bg-yellow-500 text-white rounded">Reorder</button>}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
