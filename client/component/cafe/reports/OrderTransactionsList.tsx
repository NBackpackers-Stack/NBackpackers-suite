"use client";

import React from "react";
import { DemoOrderTransaction } from "@/hooks/cafe/useCafeReports";

interface OrderTransactionsListProps {
    transactions: DemoOrderTransaction[];
    onOpenOrderDetail: (order: DemoOrderTransaction) => void;
    onResetFilters: () => void;
}

export default function OrderTransactionsList({
    transactions,
    onOpenOrderDetail,
    onResetFilters,
}: OrderTransactionsListProps) {
    return (
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                    <h2 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
                        Recent Order Transactions (Demo)
                    </h2>
                    <p className="text-xs text-slate-400 font-medium">
                        Click View Receipt to inspect itemized billing details
                    </p>
                </div>
                <span className="text-xs font-bold text-slate-500">
                    {transactions.length} {transactions.length === 1 ? "order" : "orders"}
                </span>
            </div>

            {transactions.length === 0 ? (
                <div className="py-10 text-center">
                    <p className="text-sm font-bold text-slate-700 mb-2">
                        No matching transactions found
                    </p>
                    <button
                        type="button"
                        onClick={onResetFilters}
                        className="px-4 py-1.5 rounded-xl bg-orange-500 text-white text-xs font-black cursor-pointer"
                    >
                        Clear Search
                    </button>
                </div>
            ) : (
                <div className="divide-y divide-slate-100">
                    {transactions.map((order) => (
                        <div
                            key={order.id}
                            className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                            <div className="min-w-0">
                                <div className="flex items-center gap-2 flex-wrap mb-1">
                                    <span className="text-[11px] font-black font-mono px-2 py-0.5 rounded-md bg-stone-900 text-amber-300">
                                        {order.orderCode}
                                    </span>
                                    <h3 className="text-sm font-black text-slate-900">
                                        {order.customerName}
                                    </h3>
                                    <span className="text-xs font-semibold text-slate-400">
                                        +91 {order.customerNumber}
                                    </span>
                                </div>
                                <p className="text-xs text-slate-500 font-medium truncate">
                                    {order.items.map((i) => `${i.quantity}× ${i.itemName}`).join(", ")}
                                </p>
                                <p className="text-[11px] text-slate-400 font-semibold mt-0.5">
                                    {order.createdAtLabel} · {order.paymentMethod}
                                </p>
                            </div>

                            <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                                <span
                                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${
                                        order.paymentStatus === "paid"
                                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                            : "bg-orange-50 text-orange-700 border-orange-200"
                                    }`}
                                >
                                    {order.paymentStatus}
                                </span>

                                <span className="text-sm sm:text-base font-black text-slate-900 min-w-[60px] text-right">
                                    ₹{order.totalPrice}
                                </span>

                                <button
                                    type="button"
                                    onClick={() => onOpenOrderDetail(order)}
                                    className="px-3 py-1.5 rounded-xl bg-violet-50 hover:bg-violet-100 text-violet-700 border border-violet-200 font-bold text-xs transition-colors cursor-pointer"
                                >
                                    View Receipt
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
