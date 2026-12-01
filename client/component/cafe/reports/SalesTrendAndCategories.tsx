"use client";

import React from "react";
import { CategorySalesBreakdown, DailySalesPoint } from "@/hooks/cafe/useCafeReports";

interface SalesTrendAndCategoriesProps {
    trend: DailySalesPoint[];
    categories: CategorySalesBreakdown[];
}

export default function SalesTrendAndCategories({
    trend,
    categories,
}: SalesTrendAndCategoriesProps) {
    const maxRevenue = Math.max(...trend.map((t) => t.revenue), 1);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6">
            {/* Revenue Trend Bar Chart */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 mb-5">
                    <div>
                        <h2 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
                            Revenue Trend
                        </h2>
                        <p className="text-xs text-slate-400 font-medium">
                            Demo revenue distribution across selected period
                        </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-orange-50 text-orange-700 border border-orange-200">
                        Peak: ₹{maxRevenue.toLocaleString("en-IN")}
                    </span>
                </div>

                <div className="h-52 flex items-end justify-between gap-2 sm:gap-4 pt-6 pb-2 border-b border-slate-100">
                    {trend.map((point) => {
                        const heightPct = Math.max(12, Math.round((point.revenue / maxRevenue) * 100));
                        return (
                            <div
                                key={point.label}
                                className="flex-1 flex flex-col items-center h-full justify-end group"
                            >
                                <span className="text-[10px] font-bold text-slate-500 mb-1.5 opacity-80 group-hover:opacity-100 group-hover:text-orange-600 transition-colors">
                                    ₹{point.revenue >= 1000 ? `${(point.revenue / 1000).toFixed(1)}k` : point.revenue}
                                </span>
                                <div className="w-full max-w-[44px] flex-1 flex items-end">
                                    <div
                                        style={{ height: `${heightPct}%` }}
                                        className="w-full rounded-t-xl bg-gradient-to-t from-orange-500 via-amber-500 to-amber-300 group-hover:from-orange-600 group-hover:to-amber-400 shadow-xs transition-all duration-300"
                                        title={`${point.label}: ₹${point.revenue.toLocaleString("en-IN")} (${point.orders} orders)`}
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="flex items-center justify-between gap-2 sm:gap-4 pt-2.5">
                    {trend.map((point) => (
                        <div key={point.label} className="flex-1 text-center">
                            <span className="block text-[11px] font-black text-slate-700">
                                {point.label}
                            </span>
                            <span className="block text-[10px] font-semibold text-slate-400">
                                {point.orders} ord
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Category Breakdown */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm">
                <div className="mb-4">
                    <h2 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
                        Category Breakdown
                    </h2>
                    <p className="text-xs text-slate-400 font-medium">
                        Revenue share by menu category
                    </p>
                </div>

                <div className="space-y-4">
                    {categories.map((cat) => (
                        <div key={cat.category} className="space-y-1.5">
                            <div className="flex items-center justify-between text-xs">
                                <span className="font-black text-slate-800">
                                    {cat.category}
                                </span>
                                <div className="flex items-center gap-2">
                                    <span className="text-[11px] font-semibold text-slate-400">
                                        {cat.units} sold
                                    </span>
                                    <span className="font-black text-slate-900">
                                        ₹{cat.revenue.toLocaleString("en-IN")} ({cat.sharePercent}%)
                                    </span>
                                </div>
                            </div>
                            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                    style={{ width: `${cat.sharePercent}%` }}
                                    className={`h-full rounded-full ${cat.accentClass} transition-all duration-500`}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
