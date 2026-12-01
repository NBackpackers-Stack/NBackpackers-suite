"use client";

import React from "react";
import { ReportKpiSummary } from "@/hooks/cafe/useCafeReports";

interface ReportKpiCardsProps {
    kpi: ReportKpiSummary;
}

export default function ReportKpiCards({ kpi }: ReportKpiCardsProps) {
    const cards = [
        {
            title: "Total Revenue",
            value: `₹${kpi.totalRevenue.toLocaleString("en-IN")}`,
            subtext: kpi.revenueDelta,
            icon: "💰",
            badgeClass: "bg-orange-50 text-orange-700 border-orange-200",
            borderHover: "hover:border-orange-300",
        },
        {
            title: "Total Orders",
            value: kpi.totalOrders.toLocaleString("en-IN"),
            subtext: kpi.ordersDelta,
            icon: "🧾",
            badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
            borderHover: "hover:border-emerald-300",
        },
        {
            title: "Avg Order Value",
            value: `₹${kpi.averageOrderValue}`,
            subtext: kpi.aovDelta,
            icon: "📈",
            badgeClass: "bg-violet-50 text-violet-700 border-violet-200",
            borderHover: "hover:border-violet-300",
        },
        {
            title: "Dishes Sold",
            value: kpi.totalUnitsSold.toLocaleString("en-IN"),
            subtext: `${kpi.paidPercentage}% paid orders`,
            icon: "🍽️",
            badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
            borderHover: "hover:border-amber-300",
        },
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mb-6">
            {cards.map((card) => (
                <div
                    key={card.title}
                    className={`bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/90 shadow-sm transition-all ${card.borderHover}`}
                >
                    <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                            {card.title}
                        </span>
                        <span className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-base">
                            {card.icon}
                        </span>
                    </div>

                    <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-2">
                        {card.value}
                    </div>

                    <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold border ${card.badgeClass}`}
                    >
                        {card.subtext}
                    </span>
                </div>
            ))}
        </div>
    );
}
