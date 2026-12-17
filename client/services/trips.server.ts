import TripModel from "@/models/trip.model";
import connectDB from "@/utils/db";

export async function getAllTrips() {
    await connectDB();
    return TripModel.find().exec();
}
