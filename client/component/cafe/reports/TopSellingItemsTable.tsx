"use client";

import React from "react";
import { ItemSortField, TopSellingItem } from "@/hooks/cafe/useCafeReports";

interface TopSellingItemsTableProps {
    items: TopSellingItem[];
    categoryOptions: string[];
    selectedCategory: string;
    onSelectCategory: (cat: string) => void;
    sortBy: ItemSortField;
    onChangeSortBy: (field: ItemSortField) => void;
    onResetFilters: () => void;
}

export default function TopSellingItemsTable({
    items,
    categoryOptions,
    selectedCategory,
    onSelectCategory,
    sortBy,
    onChangeSortBy,
    onResetFilters,
}: TopSellingItemsTableProps) {
    const maxRevenue = Math.max(...items.map((i) => i.totalRevenue), 1);

    return (
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm">
            {/* Header & Sort Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                <div>
                    <h2 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
                        Top Selling Dishes
                    </h2>
                    <p className="text-xs text-slate-400 font-medium">
                        Sort by highest revenue or total units ordered
                    </p>
                </div>

                <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl self-start sm:self-auto">
                    <button
                        type="button"
                        onClick={() => onChangeSortBy("revenue")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
                            sortBy === "revenue"
                                ? "bg-white text-orange-600 shadow-xs"
                                : "text-slate-500 hover:text-slate-800"
                        }`}
                    >
                        By Revenue
                    </button>
                    <button
                        type="button"
                        onClick={() => onChangeSortBy("quantity")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
                            sortBy === "quantity"
                                ? "bg-white text-orange-600 shadow-xs"
                                : "text-slate-500 hover:text-slate-800"
                        }`}
                    >
                        By Units
                    </button>
                </div>
            </div>

            {/* Category Filter Pills */}
            <div className="-mx-1 px-1 overflow-x-auto no-scrollbar flex items-center gap-1.5 pb-3 mb-3 border-b border-slate-100">
                {categoryOptions.map((cat) => {
                    const isSelected = selectedCategory === cat;
                    return (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => onSelectCategory(cat)}
                            className={`shrink-0 px-3 py-1 rounded-full text-xs font-black transition-all cursor-pointer ${
                                isSelected
                                    ? "bg-slate-900 text-white shadow-xs"
                                    : "bg-slate-50 text-slate-600 border border-slate-200 hover:bg-orange-50 hover:border-orange-200"
                            }`}
                        >
                            {cat}
                        </button>
                    );
                })}
            </div>

            {/* Items Rows */}
            {items.length === 0 ? (
                <div className="py-10 text-center">
                    <p className="text-sm font-bold text-slate-700 mb-2">
                        No items match this filter
                    </p>
                    <button
                        type="button"
                        onClick={onResetFilters}
                        className="px-4 py-1.5 rounded-xl bg-orange-500 text-white text-xs font-black cursor-pointer"
                    >
                        Reset Filters
                    </button>
                </div>
            ) : (
                <div className="divide-y divide-slate-100">
                    {items.map((item, idx) => {
                        const barWidth = Math.max(8, Math.round((item.totalRevenue / maxRevenue) * 100));
                        return (
                            <div
                                key={item.id}
                                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            >
                                <div className="flex items-center gap-3 min-w-0">
                                    <span className="w-7 h-7 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 font-black text-xs flex items-center justify-center shrink-0">
                                        {idx + 1}
                                    </span>

                                    <div className="min-w-0">
                                        <div className="flex items-center gap-2">
                                            <span
                                                className={`w-3.5 h-3.5 rounded-xs border flex items-center justify-center shrink-0 ${
                                                    item.isVeg ? "border-emerald-600" : "border-rose-600"
                                                }`}
                                            >
                                                <span
                                                    className={`w-1.5 h-1.5 rounded-full ${
                                                        item.isVeg ? "bg-emerald-600" : "bg-rose-600"
                                                    }`}
                                                />
                                            </span>
                                            <h3 className="text-sm font-black text-slate-900 truncate">
                                                {item.itemName}
                                            </h3>
                                        </div>
                                        <p className="text-[11px] font-semibold text-slate-400">
                                            {item.category} · ₹{item.unitPrice} each
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-6 pl-10 sm:pl-0">
                                    <div className="w-28 hidden md:block">
                                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                            <div
                                                style={{ width: `${barWidth}%` }}
                                                className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400"
                                            />
                                        </div>
                                    </div>

                                    <div className="text-left sm:text-right">
                                        <span className="block text-xs font-black text-slate-800">
                                            {item.quantitySold} sold
                                        </span>
                                        <span className="block text-[10px] font-semibold text-slate-400">
                                            units
                                        </span>
                                    </div>

                                    <div className="text-right min-w-[76px]">
                                        <span className="block text-sm font-black text-orange-600">
                                            ₹{item.totalRevenue.toLocaleString("en-IN")}
                                        </span>
                                        <span className="block text-[10px] font-semibold text-slate-400">
                                            revenue
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
