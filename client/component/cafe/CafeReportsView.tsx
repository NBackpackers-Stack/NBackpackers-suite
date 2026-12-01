"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ReportRange, ReportTab, useCafeReports } from "@/hooks/cafe/useCafeReports";
import ReportKpiCards from "@/component/cafe/reports/ReportKpiCards";
import SalesTrendAndCategories from "@/component/cafe/reports/SalesTrendAndCategories";
import TopSellingItemsTable from "@/component/cafe/reports/TopSellingItemsTable";
import OrderTransactionsList from "@/component/cafe/reports/OrderTransactionsList";
import OrderReceiptModal from "@/component/cafe/reports/OrderReceiptModal";

const RANGE_OPTIONS: { label: string; value: ReportRange }[] = [
    { label: "Today", value: "today" },
    { label: "Last 7 Days", value: "7d" },
    { label: "Last 30 Days", value: "30d" },
];

const TAB_OPTIONS: { label: string; value: ReportTab }[] = [
    { label: "Overview", value: "overview" },
    { label: "Item Sales", value: "items" },
    { label: "Transactions", value: "transactions" },
];

export default function CafeReportsView() {
    const router = useRouter();
    const {
        dateRange,
        setDateRange,
        activeTab,
        setActiveTab,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        isRefreshing,
        lastUpdatedLabel,
        actionMessage,
        clearActionMessage,
        kpi,
        trend,
        categories,
        itemCategoryOptions,
        topItems,
        filteredTransactions,
        selectedOrder,
        openOrderDetail,
        closeOrderDetail,
        handleRefreshDemo,
        handleExportCsv,
        handleResetFilters,
    } = useCafeReports();

    return (
        <div className="w-full max-w-full overflow-x-hidden min-h-screen bg-gradient-to-b from-orange-50/40 via-amber-50/20 to-slate-50 font-sans selection:bg-orange-200 pt-20 sm:pt-24 pb-20 px-3.5 sm:px-6">
            <div className="w-full max-w-6xl mx-auto">

                {/* Top App Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <button
                        type="button"
                        onClick={() => router.push("/cafe")}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white hover:bg-orange-50 border border-slate-200 text-slate-700 font-bold text-xs sm:text-sm shadow-2xs active:scale-95 transition-all cursor-pointer"
                    >
                        <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                        </svg>
                        <span>Back to Dashboard</span>
                    </button>

                    <div className="flex items-center gap-2 flex-wrap">
                        <button
                            type="button"
                            onClick={handleRefreshDemo}
                            disabled={isRefreshing}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs shadow-2xs active:scale-95 transition-all cursor-pointer disabled:opacity-50"
                        >
                            <svg className={`w-3.5 h-3.5 text-orange-600 ${isRefreshing ? "animate-spin" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            <span>Refresh</span>
                        </button>

                        <button
                            type="button"
                            onClick={handleExportCsv}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-violet-600 hover:bg-violet-700 text-white font-black text-xs shadow-xs active:scale-95 transition-all cursor-pointer"
                        >
                            <span>⬇</span>
                            <span>Export CSV</span>
                        </button>
                    </div>
                </div>

                {/* Hero Banner */}
                <header className="mb-6 bg-gradient-to-br from-stone-900 via-amber-950 to-orange-950 text-white rounded-3xl p-5 sm:p-7 shadow-xl shadow-amber-950/20 relative overflow-hidden border border-amber-800/30">
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-44 h-44 bg-gradient-to-br from-violet-500/20 to-amber-400/20 rounded-full blur-3xl pointer-events-none"></div>

                    <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/10 backdrop-blur-md text-amber-200 border border-white/15 text-[11px] font-bold tracking-wider uppercase mb-2">
                                <span>📊</span> Demo Analytics Preview
                            </div>
                            <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight text-white mb-1">
                                Cafe Sales & Reports
                            </h1>
                            <p className="text-amber-100/85 text-xs sm:text-sm font-medium">
                                Interactive demo preview of daily cafe revenue, top dishes, category mix, and order receipts.
                            </p>
                        </div>

                        <div className="shrink-0 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-3 text-left sm:text-right">
                            <span className="text-[10px] font-black uppercase tracking-wider text-amber-200 block">
                                Status
                            </span>
                            <span className="text-xs sm:text-sm font-black text-white">
                                {lastUpdatedLabel}
                            </span>
                        </div>
                    </div>
                </header>

                {/* Action Feedback Toast */}
                {actionMessage && (
                    <div className="mb-5 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 shadow-2xs">
                        <div className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-black text-xs shrink-0">✓</span>
                            <span>{actionMessage}</span>
                        </div>
                        <button
                            type="button"
                            onClick={clearActionMessage}
                            className="text-emerald-600 hover:text-emerald-900 font-bold px-2 cursor-pointer"
                        >
                            ✕
                        </button>
                    </div>
                )}

                {/* Controls Bar: Time Range + View Tabs + Search */}
                <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/90 shadow-sm mb-6 space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                        {/* View Tabs */}
                        <div className="inline-flex p-1 bg-slate-100 rounded-2xl self-start">
                            {TAB_OPTIONS.map((tab) => (
                                <button
                                    key={tab.value}
                                    type="button"
                                    onClick={() => setActiveTab(tab.value)}
                                    className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                                        activeTab === tab.value
                                            ? "bg-slate-900 text-white shadow-sm"
                                            : "text-slate-600 hover:text-slate-900"
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Date Range Selector */}
                        <div className="inline-flex items-center gap-1.5 flex-wrap">
                            {RANGE_OPTIONS.map((range) => (
                                <button
                                    key={range.value}
                                    type="button"
                                    onClick={() => setDateRange(range.value)}
                                    className={`px-3.5 py-2 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                                        dateRange === range.value
                                            ? "bg-orange-500 text-white border-orange-500 shadow-xs"
                                            : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-orange-50 hover:border-orange-200"
                                    }`}
                                >
                                    {range.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Search Input (for Items / Transactions) */}
                    {activeTab !== "overview" && (
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-orange-500">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={
                                    activeTab === "items"
                                        ? "Search demo dish or category..."
                                        : "Search customer name, phone, order code, or item..."
                                }
                                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-10 pr-9 py-2.5 text-base sm:text-sm font-medium text-slate-800 placeholder-slate-400 outline-none focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition-all"
                            />
                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery("")}
                                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 text-xs font-bold cursor-pointer"
                                >
                                    ✕
                                </button>
                            )}
                        </div>
                    )}
                </div>

                {/* KPI Summary Cards */}
                <ReportKpiCards kpi={kpi} />

                {/* Tab Views */}
                {activeTab === "overview" && (
                    <div className="space-y-6">
                        <SalesTrendAndCategories trend={trend} categories={categories} />
                        <TopSellingItemsTable
                            items={topItems.slice(0, 5)}
                            categoryOptions={itemCategoryOptions}
                            selectedCategory={selectedCategory}
                            onSelectCategory={setSelectedCategory}
                            sortBy={sortBy}
                            onChangeSortBy={setSortBy}
                            onResetFilters={handleResetFilters}
                        />
                    </div>
                )}

                {activeTab === "items" && (
                    <TopSellingItemsTable
                        items={topItems}
                        categoryOptions={itemCategoryOptions}
                        selectedCategory={selectedCategory}
                        onSelectCategory={setSelectedCategory}
                        sortBy={sortBy}
                        onChangeSortBy={setSortBy}
                        onResetFilters={handleResetFilters}
                    />
                )}

                {activeTab === "transactions" && (
                    <OrderTransactionsList
                        transactions={filteredTransactions}
                        onOpenOrderDetail={openOrderDetail}
                        onResetFilters={handleResetFilters}
                    />
                )}

            </div>

            {/* Receipt Detail Modal */}
            <OrderReceiptModal order={selectedOrder} onClose={closeOrderDetail} />
        </div>
    );
}
