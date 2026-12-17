"use client";

import { useState, useCallback } from "react";
import {
    editOrder,
    EditOrderPayload,
    OrderRecord,
    OrderStatus,
    PaymentStatus,
} from "@/services/order.service";

export interface UseEditOrderOptions {
    cafeName?: string;
    onSuccess?: (updatedOrder?: OrderRecord, payload?: EditOrderPayload) => Promise<void> | void;
}

export interface UseEditOrderReturn {
    updatingOrderId: string | null;
    isUpdating: boolean;
    editError: string | null;
    editSuccessMessage: string | null;
    clearEditMessages: () => void;
    handleEditOrder: (payload: EditOrderPayload) => Promise<boolean>;
    handleUpdateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
    handleUpdatePaymentStatus: (orderId: string, paymentStatus: PaymentStatus) => Promise<void>;
}

/**
 * Custom hook to update an existing cafe order's status or payment status via order.service.
 */
export function useEditOrder(options: UseEditOrderOptions = {}): UseEditOrderReturn {
    const { cafeName = "IDST Backpackers Cafe", onSuccess } = options;

    const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);
    const [editError, setEditError] = useState<string | null>(null);
    const [editSuccessMessage, setEditSuccessMessage] = useState<string | null>(null);

    const clearEditMessages = useCallback(() => {
        setEditError(null);
        setEditSuccessMessage(null);
    }, []);

    const handleEditOrder = useCallback(
        async (payload: EditOrderPayload): Promise<boolean> => {
            if (!payload.orderId) {
                setEditError("Order ID is required to update status.");
                return false;
            }

            if (!payload.status && !payload.paymentStatus) {
                setEditError("Select an order status or payment status to update.");
                return false;
            }

            try {
                setUpdatingOrderId(payload.orderId);
                clearEditMessages();

                const requestPayload: EditOrderPayload = {
                    cafeName,
                    ...payload,
                };

                const response = await editOrder(requestPayload);

                if (!response?.success) {
                    throw new Error(response?.message || "Failed to update order.");
                }

                setEditSuccessMessage(response?.message || "Order updated successfully.");

                if (onSuccess) {
                    await onSuccess(response.data, requestPayload);
                }

                return true;
            } catch (err: unknown) {
                console.error("Failed to update order:", err);
                const message =
                    err && typeof err === "object" && "message" in err && typeof err.message === "string"
                        ? err.message
                        : "Failed to update order status.";
                setEditError(message);
                return false;
            } finally {
                setUpdatingOrderId(null);
            }
        },
        [cafeName, clearEditMessages, onSuccess]
    );

    const handleUpdateOrderStatus = useCallback(
        async (orderId: string, status: OrderStatus) => {
            await handleEditOrder({ orderId, status });
        },
        [handleEditOrder]
    );

    const handleUpdatePaymentStatus = useCallback(
        async (orderId: string, paymentStatus: PaymentStatus) => {
            await handleEditOrder({ orderId, paymentStatus });
        },
        [handleEditOrder]
    );

    return {
        updatingOrderId,
        isUpdating: updatingOrderId !== null,
        editError,
        editSuccessMessage,
        clearEditMessages,
        handleEditOrder,
        handleUpdateOrderStatus,
        handleUpdatePaymentStatus,
    };
}

export default useEditOrder;
