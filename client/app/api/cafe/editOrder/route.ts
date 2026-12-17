import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import dbConnect from "@/utils/db";
import OrderModel, { OrderStatus, PaymentStatus } from "@/models/order.model";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const VALID_ORDER_STATUSES: ReadonlySet<OrderStatus> = new Set([
    "pending",
    "preparing",
    "ready",
    "completed",
    "cancelled",
]);

const VALID_PAYMENT_STATUSES: ReadonlySet<PaymentStatus> = new Set([
    "unpaid",
    "paid",
]);

const NO_CACHE_HEADERS = {
    "Cache-Control": "no-store, no-cache, must-revalidate",
    Pragma: "no-cache",
    Expires: "0",
};

export async function PATCH(req: NextRequest) {
    try {
        await dbConnect();

        const body = await req.json();
        const { orderId, status, paymentStatus } = body || {};

        if (!orderId || typeof orderId !== "string" || !mongoose.Types.ObjectId.isValid(orderId)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "A valid orderId is required.",
                },
                { status: 400 }
            );
        }

        if (status === undefined && paymentStatus === undefined) {
            return NextResponse.json(
                {
                    success: false,
                    message: "At least one of status or paymentStatus must be provided.",
                },
                { status: 400 }
            );
        }

        const updateFields: Partial<{ status: OrderStatus; paymentStatus: PaymentStatus }> = {};

        if (status !== undefined) {
            const normalizedStatus = String(status).trim().toLowerCase() as OrderStatus;
            if (!VALID_ORDER_STATUSES.has(normalizedStatus)) {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Invalid order status value.",
                    },
                    { status: 400 }
                );
            }
            updateFields.status = normalizedStatus;
        }

        if (paymentStatus !== undefined) {
            const normalizedPayment = String(paymentStatus).trim().toLowerCase() as PaymentStatus;
            if (!VALID_PAYMENT_STATUSES.has(normalizedPayment)) {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Invalid payment status value.",
                    },
                    { status: 400 }
                );
            }
            updateFields.paymentStatus = normalizedPayment;
        }

        const updatedOrder = await OrderModel.findByIdAndUpdate(
            orderId,
            { $set: updateFields },
            { new: true, runValidators: true }
        );

        if (!updatedOrder) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Order not found.",
                },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: "Order updated successfully.",
                data: updatedOrder,
            },
            {
                status: 200,
                headers: NO_CACHE_HEADERS,
            }
        );
    } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : "Internal server error";
        console.error("Error updating cafe order:", error);
        return NextResponse.json(
            {
                success: false,
                message: "Failed to update order.",
                error: errorMessage,
            },
            { status: 500 }
        );
    }
}
