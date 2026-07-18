const mongoose = require("mongoose");

const bookingsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    movie: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Movies",
      required: true,
    },
    screen: { type: String, required: true },
    seats: { type: [String], required: true },
    ticketPrice: { type: Number, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
  },
  { timestamps: true },
);

const Bookings = mongoose.model("Bookings", bookingsSchema);
module.exports = Bookings;
