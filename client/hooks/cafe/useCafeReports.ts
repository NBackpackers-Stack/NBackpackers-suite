"use client";

import { useState, useMemo, useCallback } from "react";

export type ReportRange = "today" | "7d" | "30d";
export type ReportTab = "overview" | "items" | "transactions";
export type ItemSortField = "revenue" | "quantity";

export interface ReportKpiSummary {
    totalRevenue: number;
    revenueDelta: string;
    totalOrders: number;
    ordersDelta: string;
    averageOrderValue: number;
    aovDelta: string;
    totalUnitsSold: number;
    paidPercentage: number;
}

export interface DailySalesPoint {
    label: string;
    revenue: number;
    orders: number;
}

export interface CategorySalesBreakdown {
    category: string;
    revenue: number;
    units: number;
    sharePercent: number;
    accentClass: string;
}

export interface TopSellingItem {
    id: string;
    itemName: string;
    category: string;
    unitPrice: number;
    quantitySold: number;
    totalRevenue: number;
    isVeg: boolean;
}

export interface DemoOrderTransaction {
    id: string;
    orderCode: string;
    customerName: string;
    customerNumber: string;
    createdAtLabel: string;
    paymentMethod: "UPI" | "Cash";
    paymentStatus: "paid" | "unpaid";
    status: "completed" | "ready" | "preparing";
    items: {
        itemName: string;
        category: string;
        quantity: number;
        price: number;
        subtotal: number;
    }[];
    totalUnits: number;
    totalPrice: number;
}

interface RangeDataset {
    kpi: ReportKpiSummary;
    trend: DailySalesPoint[];
    categories: CategorySalesBreakdown[];
    topItems: TopSellingItem[];
    transactions: DemoOrderTransaction[];
}

const DEMO_DATASETS: Record<ReportRange, RangeDataset> = {
    today: {
        kpi: {
            totalRevenue: 6840,
            revenueDelta: "+14.2% vs yesterday",
            totalOrders: 42,
            ordersDelta: "+6 orders",
            averageOrderValue: 163,
            aovDelta: "+₹11 avg",
            totalUnitsSold: 89,
            paidPercentage: 93,
        },
        trend: [
            { label: "9 AM", revenue: 620, orders: 5 },
            { label: "11 AM", revenue: 1140, orders: 8 },
            { label: "1 PM", revenue: 1680, orders: 10 },
            { label: "3 PM", revenue: 950, orders: 6 },
            { label: "5 PM", revenue: 1590, orders: 8 },
            { label: "7 PM", revenue: 860, orders: 5 },
        ],
        categories: [
            { category: "Cold Beverage", revenue: 1960, units: 24, sharePercent: 29, accentClass: "bg-cyan-500" },
            { category: "Maggi & More", revenue: 1420, units: 26, sharePercent: 21, accentClass: "bg-amber-500" },
            { category: "Hot Beverage", revenue: 980, units: 39, sharePercent: 14, accentClass: "bg-orange-500" },
            { category: "Burgers & Wraps", revenue: 1320, units: 16, sharePercent: 19, accentClass: "bg-rose-500" },
            { category: "Italian & Pasta", revenue: 1160, units: 12, sharePercent: 17, accentClass: "bg-violet-500" },
        ],
        topItems: [
            { id: "t-1", itemName: "Cold Coffee", category: "Cold Beverage", unitPrice: 70, quantitySold: 18, totalRevenue: 1260, isVeg: true },
            { id: "t-2", itemName: "Cheese Maggi", category: "Maggi & More", unitPrice: 60, quantitySold: 14, totalRevenue: 840, isVeg: true },
            { id: "t-3", itemName: "Chicken Wrap", category: "Wraps", unitPrice: 100, quantitySold: 8, totalRevenue: 800, isVeg: false },
            { id: "t-4", itemName: "Tea", category: "Hot Beverage", unitPrice: 15, quantitySold: 32, totalRevenue: 480, isVeg: true },
            { id: "t-5", itemName: "White Sauce Pasta", category: "Pasta", unitPrice: 100, quantitySold: 6, totalRevenue: 600, isVeg: true },
            { id: "t-6", itemName: "Chicken Momos", category: "Momos", unitPrice: 140, quantitySold: 4, totalRevenue: 560, isVeg: false },
            { id: "t-7", itemName: "Peri Peri Fries", category: "Chinese", unitPrice: 80, quantitySold: 7, totalRevenue: 560, isVeg: true },
            { id: "t-8", itemName: "Grilled Sandwich", category: "Italian", unitPrice: 80, quantitySold: 6, totalRevenue: 480, isVeg: true },
        ],
        transactions: [
            {
                id: "ord-101",
                orderCode: "#ORD-408",
                customerName: "Aarav Mehta",
                customerNumber: "9876543210",
                createdAtLabel: "Today, 6:42 PM",
                paymentMethod: "UPI",
                paymentStatus: "paid",
                status: "completed",
                items: [
                    { itemName: "Cold Coffee", category: "Cold Beverage", quantity: 2, price: 70, subtotal: 140 },
                    { itemName: "Cheese Maggi", category: "Maggi & More", quantity: 1, price: 60, subtotal: 60 },
                ],
                totalUnits: 3,
                totalPrice: 200,
            },
            {
                id: "ord-102",
                orderCode: "#ORD-407",
                customerName: "Priya Sharma",
                customerNumber: "9811223344",
                createdAtLabel: "Today, 5:58 PM",
                paymentMethod: "UPI",
                paymentStatus: "paid",
                status: "completed",
                items: [
                    { itemName: "Chicken Momos", category: "Momos", quantity: 1, price: 140, subtotal: 140 },
                    { itemName: "Lemon Ice Tea", category: "Cold Beverage", quantity: 2, price: 70, subtotal: 140 },
                ],
                totalUnits: 3,
                totalPrice: 280,
            },
            {
                id: "ord-103",
                orderCode: "#ORD-406",
                customerName: "Rohan Verma",
                customerNumber: "9900112233",
                createdAtLabel: "Today, 5:15 PM",
                paymentMethod: "Cash",
                paymentStatus: "unpaid",
                status: "ready",
                items: [
                    { itemName: "Tea", category: "Hot Beverage", quantity: 4, price: 15, subtotal: 60 },
                    { itemName: "Samosa", category: "Snacks & Bites", quantity: 4, price: 15, subtotal: 60 },
                ],
                totalUnits: 8,
                totalPrice: 120,
            },
            {
                id: "ord-104",
                orderCode: "#ORD-405",
                customerName: "Sneha Kapoor",
                customerNumber: "9765432109",
                createdAtLabel: "Today, 3:30 PM",
                paymentMethod: "UPI",
                paymentStatus: "paid",
                status: "completed",
                items: [
                    { itemName: "White Sauce Pasta", category: "Pasta", quantity: 2, price: 100, subtotal: 200 },
                    { itemName: "Virgin Mojito", category: "Cold Beverage", quantity: 1, price: 70, subtotal: 70 },
                ],
                totalUnits: 3,
                totalPrice: 270,
            },
        ],
    },
    "7d": {
        kpi: {
            totalRevenue: 44920,
            revenueDelta: "+9.8% vs prev week",
            totalOrders: 274,
            ordersDelta: "+28 orders",
            averageOrderValue: 164,
            aovDelta: "+₹8 avg",
            totalUnitsSold: 618,
            paidPercentage: 95,
        },
        trend: [
            { label: "Mon", revenue: 5120, orders: 32 },
            { label: "Tue", revenue: 5840, orders: 36 },
            { label: "Wed", revenue: 6290, orders: 38 },
            { label: "Thu", revenue: 5980, orders: 37 },
            { label: "Fri", revenue: 7420, orders: 45 },
            { label: "Sat", revenue: 7430, orders: 44 },
            { label: "Sun", revenue: 6840, orders: 42 },
        ],
        categories: [
            { category: "Cold Beverage", revenue: 13200, units: 164, sharePercent: 29, accentClass: "bg-cyan-500" },
            { category: "Maggi & More", revenue: 9420, units: 174, sharePercent: 21, accentClass: "bg-amber-500" },
            { category: "Burgers & Wraps", revenue: 8890, units: 108, sharePercent: 20, accentClass: "bg-rose-500" },
            { category: "Italian & Pasta", revenue: 7610, units: 82, sharePercent: 17, accentClass: "bg-violet-500" },
            { category: "Hot Beverage", revenue: 5800, units: 230, sharePercent: 13, accentClass: "bg-orange-500" },
        ],
        topItems: [
            { id: "w-1", itemName: "Cold Coffee", category: "Cold Beverage", unitPrice: 70, quantitySold: 112, totalRevenue: 7840, isVeg: true },
            { id: "w-2", itemName: "Cheese Maggi", category: "Maggi & More", unitPrice: 60, quantitySold: 86, totalRevenue: 5160, isVeg: true },
            { id: "w-3", itemName: "Chicken Wrap", category: "Wraps", unitPrice: 100, quantitySold: 49, totalRevenue: 4900, isVeg: false },
            { id: "w-4", itemName: "Chicken Momos", category: "Momos", unitPrice: 140, quantitySold: 31, totalRevenue: 4340, isVeg: false },
            { id: "w-5", itemName: "White Sauce Pasta", category: "Pasta", unitPrice: 100, quantitySold: 39, totalRevenue: 3900, isVeg: true },
            { id: "w-6", itemName: "Tea", category: "Hot Beverage", unitPrice: 15, quantitySold: 196, totalRevenue: 2940, isVeg: true },
            { id: "w-7", itemName: "Peri Peri Fries", category: "Chinese", unitPrice: 80, quantitySold: 42, totalRevenue: 3360, isVeg: true },
            { id: "w-8", itemName: "Veg Burger", category: "Burgers", unitPrice: 50, quantitySold: 54, totalRevenue: 2700, isVeg: true },
        ],
        transactions: [
            {
                id: "ord-201",
                orderCode: "#ORD-408",
                customerName: "Aarav Mehta",
                customerNumber: "9876543210",
                createdAtLabel: "Today, 6:42 PM",
                paymentMethod: "UPI",
                paymentStatus: "paid",
                status: "completed",
                items: [
                    { itemName: "Cold Coffee", category: "Cold Beverage", quantity: 2, price: 70, subtotal: 140 },
                    { itemName: "Cheese Maggi", category: "Maggi & More", quantity: 1, price: 60, subtotal: 60 },
                ],
                totalUnits: 3,
                totalPrice: 200,
            },
            {
                id: "ord-202",
                orderCode: "#ORD-391",
                customerName: "Kabir Malhotra",
                customerNumber: "9822334455",
                createdAtLabel: "Yesterday, 8:10 PM",
                paymentMethod: "UPI",
                paymentStatus: "paid",
                status: "completed",
                items: [
                    { itemName: "Veggie Pizza", category: "Italian", quantity: 2, price: 100, subtotal: 200 },
                    { itemName: "Oreo Shake", category: "Cold Beverage", quantity: 2, price: 100, subtotal: 200 },
                ],
                totalUnits: 4,
                totalPrice: 400,
            },
            {
                id: "ord-203",
                orderCode: "#ORD-375",
                customerName: "Ananya Roy",
                customerNumber: "9845612300",
                createdAtLabel: "2 days ago, 4:25 PM",
                paymentMethod: "Cash",
                paymentStatus: "paid",
                status: "completed",
                items: [
                    { itemName: "Paneer Paratha", category: "Breakfast", quantity: 2, price: 80, subtotal: 160 },
                    { itemName: "Coffee", category: "Hot Beverage", quantity: 2, price: 25, subtotal: 50 },
                ],
                totalUnits: 4,
                totalPrice: 210,
            },
            {
                id: "ord-204",
                orderCode: "#ORD-359",
                customerName: "Vikram Joshi",
                customerNumber: "9911002244",
                createdAtLabel: "4 days ago, 1:12 PM",
                paymentMethod: "UPI",
                paymentStatus: "paid",
                status: "completed",
                items: [
                    { itemName: "Lunch Thali (Dal, Sabji, Chapati, Rice, Salad)", category: "Indian", quantity: 3, price: 100, subtotal: 300 },
                ],
                totalUnits: 3,
                totalPrice: 300,
            },
        ],
    },
    "30d": {
        kpi: {
            totalRevenue: 186450,
            revenueDelta: "+18.5% vs last month",
            totalOrders: 1120,
            ordersDelta: "+145 orders",
            averageOrderValue: 166,
            aovDelta: "+₹14 avg",
            totalUnitsSold: 2540,
            paidPercentage: 96,
        },
        trend: [
            { label: "Wk 1", revenue: 41200, orders: 252 },
            { label: "Wk 2", revenue: 45800, orders: 276 },
            { label: "Wk 3", revenue: 48650, orders: 294 },
            { label: "Wk 4", revenue: 50800, orders: 298 },
        ],
        categories: [
            { category: "Cold Beverage", revenue: 54100, units: 685, sharePercent: 29, accentClass: "bg-cyan-500" },
            { category: "Maggi & More", revenue: 39200, units: 720, sharePercent: 21, accentClass: "bg-amber-500" },
            { category: "Burgers & Wraps", revenue: 35800, units: 432, sharePercent: 19, accentClass: "bg-rose-500" },
            { category: "Italian & Pasta", revenue: 32400, units: 348, sharePercent: 17, accentClass: "bg-violet-500" },
            { category: "Hot Beverage", revenue: 24950, units: 955, sharePercent: 14, accentClass: "bg-orange-500" },
        ],
        topItems: [
            { id: "m-1", itemName: "Cold Coffee", category: "Cold Beverage", unitPrice: 70, quantitySold: 462, totalRevenue: 32340, isVeg: true },
            { id: "m-2", itemName: "Cheese Maggi", category: "Maggi & More", unitPrice: 60, quantitySold: 348, totalRevenue: 20880, isVeg: true },
            { id: "m-3", itemName: "Chicken Wrap", category: "Wraps", unitPrice: 100, quantitySold: 196, totalRevenue: 19600, isVeg: false },
            { id: "m-4", itemName: "Chicken Momos", category: "Momos", unitPrice: 140, quantitySold: 132, totalRevenue: 18480, isVeg: false },
            { id: "m-5", itemName: "White Sauce Pasta", category: "Pasta", unitPrice: 100, quantitySold: 164, totalRevenue: 16400, isVeg: true },
            { id: "m-6", itemName: "Oreo Shake", category: "Cold Beverage", unitPrice: 100, quantitySold: 142, totalRevenue: 14200, isVeg: true },
            { id: "m-7", itemName: "Tea", category: "Hot Beverage", unitPrice: 15, quantitySold: 810, totalRevenue: 12150, isVeg: true },
            { id: "m-8", itemName: "Veggie Pizza", category: "Italian", unitPrice: 100, quantitySold: 118, totalRevenue: 11800, isVeg: true },
        ],
        transactions: [
            {
                id: "ord-301",
                orderCode: "#ORD-408",
                customerName: "Aarav Mehta",
                customerNumber: "9876543210",
                createdAtLabel: "Today, 6:42 PM",
                paymentMethod: "UPI",
                paymentStatus: "paid",
                status: "completed",
                items: [
                    { itemName: "Cold Coffee", category: "Cold Beverage", quantity: 2, price: 70, subtotal: 140 },
                    { itemName: "Cheese Maggi", category: "Maggi & More", quantity: 1, price: 60, subtotal: 60 },
                ],
                totalUnits: 3,
                totalPrice: 200,
            },
            {
                id: "ord-302",
                orderCode: "#ORD-312",
                customerName: "Devansh Nair",
                customerNumber: "9711223344",
                createdAtLabel: "11 days ago, 7:20 PM",
                paymentMethod: "UPI",
                paymentStatus: "paid",
                status: "completed",
                items: [
                    { itemName: "Chicken Burger", category: "Burgers", quantity: 3, price: 70, subtotal: 210 },
                    { itemName: "Peri Peri Fries", category: "Chinese", quantity: 2, price: 80, subtotal: 160 },
                ],
                totalUnits: 5,
                totalPrice: 370,
            },
            {
                id: "ord-303",
                orderCode: "#ORD-244",
                customerName: "Meera Kulkarni",
                customerNumber: "9833445566",
                createdAtLabel: "19 days ago, 12:45 PM",
                paymentMethod: "Cash",
                paymentStatus: "paid",
                status: "completed",
                items: [
                    { itemName: "Masala Dosa (Weekly)", category: "Indian", quantity: 2, price: 100, subtotal: 200 },
                    { itemName: "Coffee", category: "Hot Beverage", quantity: 2, price: 25, subtotal: 50 },
                ],
                totalUnits: 4,
                totalPrice: 250,
            },
        ],
    },
};

export interface UseCafeReportsReturn {
    dateRange: ReportRange;
    setDateRange: (range: ReportRange) => void;
    activeTab: ReportTab;
    setActiveTab: (tab: ReportTab) => void;
    selectedCategory: string;
    setSelectedCategory: (cat: string) => void;
    searchQuery: string;
    setSearchQuery: (q: string) => void;
    sortBy: ItemSortField;
    setSortBy: (field: ItemSortField) => void;
    isRefreshing: boolean;
    lastUpdatedLabel: string;
    actionMessage: string | null;
    clearActionMessage: () => void;

    kpi: ReportKpiSummary;
    trend: DailySalesPoint[];
    categories: CategorySalesBreakdown[];
    itemCategoryOptions: string[];
    topItems: TopSellingItem[];
    filteredTransactions: DemoOrderTransaction[];

    selectedOrder: DemoOrderTransaction | null;
    openOrderDetail: (order: DemoOrderTransaction) => void;
    closeOrderDetail: () => void;

    handleRefreshDemo: () => void;
    handleExportCsv: () => void;
    handleResetFilters: () => void;
}

/**
 * Custom hook managing demo report state, filters, CSV export, and UI actions for Cafe Reports.
 */
export function useCafeReports(): UseCafeReportsReturn {
    const [dateRange, setDateRange] = useState<ReportRange>("7d");
    const [activeTab, setActiveTab] = useState<ReportTab>("overview");
    const [selectedCategory, setSelectedCategory] = useState<string>("All");
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [sortBy, setSortBy] = useState<ItemSortField>("revenue");
    const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
    const [lastUpdatedLabel, setLastUpdatedLabel] = useState<string>("Demo Snapshot");
    const [actionMessage, setActionMessage] = useState<string | null>(null);
    const [selectedOrder, setSelectedOrder] = useState<DemoOrderTransaction | null>(null);

    const activeDataset = DEMO_DATASETS[dateRange];

    const clearActionMessage = useCallback(() => {
        setActionMessage(null);
    }, []);

    const itemCategoryOptions = useMemo(() => {
        const unique = Array.from(new Set(activeDataset.topItems.map((i) => i.category)));
        return ["All", ...unique];
    }, [activeDataset.topItems]);

    const topItems = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        const filtered = activeDataset.topItems.filter((it) => {
            const matchesCat = selectedCategory === "All" || it.category === selectedCategory;
            const matchesSearch =
                q === "" ||
                it.itemName.toLowerCase().includes(q) ||
                it.category.toLowerCase().includes(q);
            return matchesCat && matchesSearch;
        });

        return [...filtered].sort((a, b) =>
            sortBy === "revenue" ? b.totalRevenue - a.totalRevenue : b.quantitySold - a.quantitySold
        );
    }, [activeDataset.topItems, selectedCategory, searchQuery, sortBy]);

    const filteredTransactions = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return activeDataset.transactions.filter((order) => {
            if (!q) return true;
            return (
                order.customerName.toLowerCase().includes(q) ||
                order.customerNumber.includes(q) ||
                order.orderCode.toLowerCase().includes(q) ||
                order.items.some((i) => i.itemName.toLowerCase().includes(q))
            );
        });
    }, [activeDataset.transactions, searchQuery]);

    const openOrderDetail = useCallback((order: DemoOrderTransaction) => {
        setSelectedOrder(order);
    }, []);

    const closeOrderDetail = useCallback(() => {
        setSelectedOrder(null);
    }, []);

    const handleRefreshDemo = useCallback(() => {
        setIsRefreshing(true);
        setActionMessage(null);
        setTimeout(() => {
            const nowLabel = new Date().toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
            });
            setLastUpdatedLabel(`Synced ${nowLabel}`);
            setIsRefreshing(false);
            setActionMessage("Demo report metrics refreshed.");
        }, 350);
    }, []);

    const handleResetFilters = useCallback(() => {
        setSelectedCategory("All");
        setSearchQuery("");
        setSortBy("revenue");
        setActionMessage("Filters reset to default.");
    }, []);

    const handleExportCsv = useCallback(() => {
        try {
            const header = ["Item Name", "Category", "Unit Price (INR)", "Units Sold", "Total Revenue (INR)"];
            const rows = topItems.map((it) => [
                `"${it.itemName.replace(/"/g, '""')}"`,
                `"${it.category.replace(/"/g, '""')}"`,
                it.unitPrice,
                it.quantitySold,
                it.totalRevenue,
            ]);
            const csvContent = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
            const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `cafe-demo-report-${dateRange}.csv`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            setActionMessage(`Exported ${topItems.length} item rows as CSV (${dateRange}).`);
        } catch {
            setActionMessage("Could not export CSV in this browser.");
        }
    }, [topItems, dateRange]);

    return {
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
        kpi: activeDataset.kpi,
        trend: activeDataset.trend,
        categories: activeDataset.categories,
        itemCategoryOptions,
        topItems,
        filteredTransactions,
        selectedOrder,
        openOrderDetail,
        closeOrderDetail,
        handleRefreshDemo,
        handleExportCsv,
        handleResetFilters,
    };
}

export default useCafeReports;
