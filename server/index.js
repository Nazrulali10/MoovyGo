const express = require("express");
const App = express();
const cors = require("cors");
const connectDB = require("./configs/mongoose");
const dotenv = require("dotenv");
dotenv.config();
const connectCloudinary = require("./configs/cloudinary");
const bookingRouter = require("./routes/bookingRoutes");
const movieRouter = require("./routes/movieRoutes");
const ownerRouter = require("./routes/ownerRoutes");
const userRouter = require("./routes/userRoutes");
const cookieParser = require("cookie-parser");
const http = require("http");
const { Server } = require("socket.io");
const  SeatHold = require("./models/SeatHold");

const PORT = process.env.PORT || 5000;
const allowedOrigins = [
  "http://localhost:5173",
  "https://moovygo-client.vercel.app",
];

const server = http.createServer(App);
const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    credentials: true,
  },
});



io.on("connection", (socket) => {
  console.log("Connected User: ", socket.id);

  socket.on("disconnect", () => {
    console.log("Disconnected User: ", socket.id);
  });

  socket.on("JoinMovie", (id) => {
    socket.join(id.toString());
    console.log(`${socket.id} Joined ${id}`);
  });

  socket.on("holdSeat", async ({ movieId, seat }) => {
    const existingHold = await SeatHold.findOne({
      movieId,
      seat,
    });

    if (existingHold) {
      socket.emit("seatError", {
        seat,
        message: "Seat is already held",
      });

      return;
    }

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await SeatHold.create({
      movieId,
      seat,
      socketId: socket.id,
      expiresAt,
    });

    socket.to(movieId.toString()).emit("seatHeld", {
      seat,
    });
  });

  socket.on("releaseSeat", async ({ movieId, seat }) => {
    const deletedHold = await SeatHold.deleteOne({
      movieId,
      seat,
      socketId: socket.id,
    });

    if (deletedHold.deletedCount === 0) {
      return;
    }

    socket.to(movieId.toString()).emit("seatReleased", {
      seat,
    });
  });
});

App.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);
App.use(express.urlencoded({ extended: true }));
App.use(express.json());
App.use(cookieParser());

App.use("/api/booking", bookingRouter);
App.use("/api/movie", movieRouter);
App.use("/api/owner", ownerRouter);
App.use("/api/user", userRouter);

App.get("/", (req, res) => {
  res.send("Working");
});

const connections = async () => {
  console.log("conn is runnning")
  await connectDB();
  await connectCloudinary();
};

server.listen(PORT, () => {
  console.log("listen block is running")
  connections();
  console.log(`server is running on ${PORT}`);
});
