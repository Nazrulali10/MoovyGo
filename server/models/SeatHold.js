const mongoose = require("mongoose");

const seatHoldSchema = new mongoose.Schema({
  movieId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Movies",
    required: true,
  },

  seat: {
    type: String,
    required: true,
  },

   socketId: {
    type: String,
    required: true,
  },

  expiresAt: {
    type: Date,
    required: true,
  },
});

seatHoldSchema.index(
  { movieId: 1, seat: 1 },
  { unique: true }
);

const SeatHold = mongoose.model("SeatHold", seatHoldSchema);

module.exports= SeatHold;