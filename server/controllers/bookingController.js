const Bookings = require("../models/Bookings");
const Movies = require("../models/Movies");

const submitBooking = async (req, res) => {
  try {
    const bookingData = req.body;
    const movie = await Movies.findById(bookingData.movie);
    if (!movie) {
      return res.json({ success: false, message: "Movie not found" });
    }
    const updatedSeats = movie.seats.map((seat) => {
      if (bookingData.seats.includes(seat.number)) {
        if (!seat.isAvailable) {
          throw new Error(`Seat ${seat.number} is already booked.`);
        }
        return { ...seat, isAvailable: false };
      }
      return seat;
    });

    movie.seats = updatedSeats;
    await movie.save();

    const booking = await Bookings.create({ ...bookingData });

    res.json({ success: true, message: "Ticket booked", booking });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

const getBookings = async (req, res) => {
  try {
    const bookings = await Bookings.find({})
      .populate("userId")
      .populate("movie");
    if (bookings) {
      res.json({ success: true, bookings });
    } else {
      res.json({ success: false, message: "Booking controller error" });
    }
  } catch (error) {
    res.json(error.message);
    console.log(error.message);
  }
};

const getMyBookings = async (req, res) => {
  try {
    const userId = await req.body.userId;
    const mybookings = await Bookings.find({ userId })
      .populate("userId")
      .populate("movie");
    if (mybookings) {
      res.json({ success: true, mybookings });
    } else {
      res.json({ success: false, message: "Booking controller error" });
    }
  } catch (error) {
    res.json(error.message);
    console.log(error.message);
  }
};

module.exports = { getBookings, submitBooking, getMyBookings };
