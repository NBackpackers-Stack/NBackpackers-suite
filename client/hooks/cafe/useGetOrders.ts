"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { getOrders, OrderRecord } from "@/services/order.service";

const PAGE_SIZE = 10;
const POLL_INTERVAL_MS = 5000;

export interface UseGetOrdersReturn {
    orders: OrderRecord[];
    filteredOrders: OrderRecord[];
    totalOrders: number;
    hasMore: boolean;
    isLoading: boolean;
    isLoadingMore: boolean;
    errorMessage: string | null;
    clearError: () => void;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    statusFilter: string;
    setStatusFilter: (status: string) => void;
    handleShowMore: () => Promise<void>;
    refetchOrders: () => Promise<void>;
}

/**
 * Custom hook to fetch and manage paginated cafe orders (10 at a time)
 * with 5-second background polling for latest orders and "Show 10 More" loading.
 */
export function useGetOrders(cafeName = "IDST Backpackers Cafe"): UseGetOrdersReturn {
    const [orders, setOrders] = useState<OrderRecord[]>([]);
    const [page, setPage] = useState<number>(1);
    const pageRef = useRef<number>(1);
    const [totalOrders, setTotalOrders] = useState<number>(0);
    const [hasMore, setHasMore] = useState<boolean>(false);

    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const [searchQuery, setSearchQuery] = useState<string>("");
    const [statusFilter, setStatusFilter] = useState<string>("All");

    const clearError = useCallback(() => {
        setErrorMessage(null);
    }, []);

    const fetchOrdersBatch = useCallback(
        async (targetPage: number, append: boolean, isSilent = false) => {
            try {
                if (append) {
                    setIsLoadingMore(true);
                } else if (!isSilent) {
                    setIsLoading(true);
                }
                if (!isSilent) {
                    setErrorMessage(null);
                }

                // When silently refreshing in background, keep currently loaded pages intact so older items don't collapse
                const requestPage = isSilent ? 1 : targetPage;
                const requestLimit = isSilent
                    ? Math.min(pageRef.current * PAGE_SIZE, 100)
                    : PAGE_SIZE;

                const res = await getOrders({
                    cafeName,
                    page: requestPage,
                    limit: requestLimit,
                    status: statusFilter !== "All" ? statusFilter : undefined,
                });

                const incoming: OrderRecord[] = Array.isArray(res?.data) ? res.data : [];

                setOrders((prev) => {
                    if (!append) return incoming;
                    const seenIds = new Set(prev.map((o) => o._id));
                    const uniqueNext = incoming.filter((o) => !seenIds.has(o._id));
                    return [...prev, ...uniqueNext];
                });

                const resolvedTotal =
                    typeof res?.total === "number"
                        ? res.total
                        : append
                        ? undefined
                        : incoming.length;

                if (resolvedTotal !== undefined) {
                    setTotalOrders(resolvedTotal);
                } else if (append) {
                    setTotalOrders((prevTotal) => Math.max(prevTotal, targetPage * PAGE_SIZE));
                }

                if (typeof res?.hasMore === "boolean") {
                    setHasMore(res.hasMore);
                } else if (typeof res?.total === "number") {
                    setHasMore(requestPage * requestLimit < res.total);
                } else {
                    setHasMore(incoming.length === requestLimit);
                }

                if (!isSilent) {
                    pageRef.current = targetPage;
                    setPage(targetPage);
                }
            } catch (err: unknown) {
                console.warn("Failed to fetch orders:", err);
                if (!isSilent) {
                    const message =
                        err && typeof err === "object" && "message" in err && typeof err.message === "string"
                            ? err.message
                            : "Failed to load orders.";
                    setErrorMessage(message);
                    if (!append) {
                        setOrders([]);
                        setHasMore(false);
                    }
                }
            } finally {
                if (append) {
                    setIsLoadingMore(false);
                } else if (!isSilent) {
                    setIsLoading(false);
                }
            }
        },
        [cafeName, statusFilter]
    );

    // Fetch initial orders and poll every 5 seconds for latest orders
    useEffect(() => {
        pageRef.current = 1;
        setPage(1);
        fetchOrdersBatch(1, false, false);

        const intervalId = setInterval(() => {
            fetchOrdersBatch(1, false, true);
        }, POLL_INTERVAL_MS);

        const handleVisibilityOrFocus = () => {
            if (document.visibilityState === "visible") {
                fetchOrdersBatch(1, false, true);
            }
        };

        window.addEventListener("focus", handleVisibilityOrFocus);
        document.addEventListener("visibilitychange", handleVisibilityOrFocus);

        return () => {
            clearInterval(intervalId);
            window.removeEventListener("focus", handleVisibilityOrFocus);
            document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
        };
    }, [fetchOrdersBatch]);

    const handleShowMore = useCallback(async () => {
        if (isLoadingMore || !hasMore) return;
        await fetchOrdersBatch(page + 1, true, false);
    }, [fetchOrdersBatch, page, isLoadingMore, hasMore]);

    const refetchOrders = useCallback(async () => {
        pageRef.current = 1;
        setPage(1);
        await fetchOrdersBatch(1, false, false);
    }, [fetchOrdersBatch]);

    const filteredOrders = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        return orders.filter((order) => {
            const matchesStatus = statusFilter === "All" || order.status === statusFilter;
            const matchesQuery =
                query === "" ||
                order.customerName.toLowerCase().includes(query) ||
                order.customerNumber.toLowerCase().includes(query) ||
                order._id.toLowerCase().includes(query) ||
                order.items.some((it) => it.itemName.toLowerCase().includes(query));
            return matchesStatus && matchesQuery;
        });
    }, [orders, searchQuery, statusFilter]);

    return {
        orders,
        filteredOrders,
        totalOrders,
        hasMore,
        isLoading,
        isLoadingMore,
        errorMessage,
        clearError,
        searchQuery,
        setSearchQuery,
        statusFilter,
        setStatusFilter,
        handleShowMore,
        refetchOrders,
    };
}

export default useGetOrders;
