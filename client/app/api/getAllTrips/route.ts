import { getAllTrips } from "@/services/trips.server";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        return NextResponse.json(await getAllTrips());
    } catch (error) {
        console.error(error);
        return NextResponse.json({ message: "Error fetching trips" }, { status: 500 });
    }
}
