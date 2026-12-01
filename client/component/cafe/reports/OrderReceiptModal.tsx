"use client";

import React from "react";
import { DemoOrderTransaction } from "@/hooks/cafe/useCafeReports";

interface OrderReceiptModalProps {
    order: DemoOrderTransaction | null;
    onClose: () => void;
}

export default function OrderReceiptModal({ order, onClose }: OrderReceiptModalProps) {
    if (!order) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
                <div className="px-5 py-4 bg-gradient-to-r from-stone-900 via-amber-950 to-orange-950 text-white flex items-center justify-between">
                    <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 block">
                            Demo Receipt
                        </span>
                        <h3 className="text-base font-black tracking-tight">
                            {order.orderCode} · {order.customerName}
                        </h3>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center text-sm font-bold cursor-pointer"
                    >
                        ✕
                    </button>
                </div>

                <div className="p-5 space-y-4">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>+91 {order.customerNumber}</span>
                        <span>{order.createdAtLabel}</span>
                    </div>

                    <div className="bg-amber-50/50 border border-amber-200/70 rounded-2xl p-3.5 divide-y divide-amber-100">
                        {order.items.map((item, idx) => (
                            <div key={idx} className="py-2 flex items-center justify-between text-xs">
                                <div>
                                    <p className="font-extrabold text-slate-900">{item.itemName}</p>
                                    <p className="text-[10px] text-slate-500 font-medium">
                                        {item.category} · ₹{item.price} × {item.quantity}
                                    </p>
                                </div>
                                <span className="font-black text-slate-900">₹{item.subtotal}</span>
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                        <div>
                            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                                Paid via {order.paymentMethod}
                            </span>
                            <span className="text-xs font-bold text-slate-600">
                                {order.totalUnits} {order.totalUnits === 1 ? "unit" : "units"}
                            </span>
                        </div>
                        <span className="text-2xl font-black text-orange-600">
                            ₹{order.totalPrice}
                        </span>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-black text-white font-black text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                        Close Preview
                    </button>
                </div>
            </div>
        </div>
    );
}
