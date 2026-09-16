import { useParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { useEffect, useState } from "react";
import Seat from "../components/Seat";
import toast from "react-hot-toast";
import Button from "../components/ui/Button";
import socket from "../lib/socket";
import { useRef } from "react";

const SelectSeat = () => {
  const [selectedShow, setSelectedShow] = useState();
  const [heldSeats, setHeldSeats] = useState([]);
  const selectedSeatsRef = useRef([]);
  const { id } = useParams();
  const {
    Navigate,
    selectedSeats,
    authUser,
    currency,
    movies,
    axios,
    setSelectedSeats,
  } = useAppContext();

  const indicators = [
    {
      title: "Available",
      colorClass: "bg-green-200 dark:bg-green-400",
    },
    {
      title: "Not Available",
      colorClass: "bg-red-400 dark:bg-red-600",
    },
    {
      title: "Selected Seats",
      colorClass: "bg-yellow-200",
    },
  ];

  const movie = movies.find((item) => item._id === id);

  const ticketPrice = () => {
    return selectedSeats
      ? movie.ticketPrice * selectedSeats.length
      : movie.ticketPrice;
  };

  const handleClick = async () => {
    try {
      if (selectedSeats.length === 0) {
        toast.error("Please select seat before confirming");
        return;
      }
      if (!selectedShow) {
        toast.error("Please select show time");
        return;
      }
      if (!authUser) {
        toast.error("Sign in before confirming");
        return;
      }

      const bookingData = {
        movie: id,
        screen: movie.screen,
        seats: selectedSeats,
        ticketPrice: ticketPrice(),
        date: movie.time.date,
        time: selectedShow,
      };
      const { data } = await axios.post(
        "/api/booking/submitbooking",
        bookingData,
      );
      if (data.success) {
        toast.success(data.message);
        Navigate(`/ticket/${data.booking._id}`);
        setSelectedSeats([]);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }

   
  };

  const handleSeatHold = (seat) => {
  socket.emit("holdSeat", {
    movieId: id,
    seat: seat,
  });
};

const handleSeatRelease = (seat) => {
  socket.emit("releaseSeat", {
    movieId: id,
    seat: seat,
  });
};

useEffect(() => {
  selectedSeatsRef.current = selectedSeats;
}, [selectedSeats]);

useEffect(() => {
  return () => {
    selectedSeatsRef.current.forEach((seat) => {
      socket.emit("releaseSeat", {
        movieId: id,
        seat,
      });
    });
  };
}, [id]);


  useEffect(() => {
  const handleSeatHeld = ({ seat }) => {
    setHeldSeats((prev) => {
      if (prev.includes(seat)) {
        return prev;
      }

      return [...prev, seat];
    });
  };

  const handleSeatReleased = ({ seat }) => {
    setHeldSeats((prev) => {
      return prev.filter((item) => item !== seat);
    });
  };

  socket.on("seatHeld", handleSeatHeld);
  socket.on("seatReleased", handleSeatReleased);

  return () => {
    socket.off("seatHeld", handleSeatHeld);
    socket.off("seatReleased", handleSeatReleased);
  };
}, []);

  useEffect(()=>{
    socket.emit("JoinMovie",id)
  },[id])
  
   useEffect(() => {
    setSelectedSeats([]);
}, [id]);


  return (
    <div className="w-full h-auto flex flex-col px-10 md:px-30 pb-25">
      <div className="w-full flex flex-col gap-2 justify-center items-center pt-10 mb-10">
        <h1 className="text-xl md:text-3xl text-black dark:text-white font-medium">
          Select Seats
        </h1>
        <div className="w-20 h-0.5 mt-1 rounded-full bg-red-500"></div>
      </div>

      <div className="flex md:flex-row flex-col">
        <div className="w-60 md:w-120  text-black dark:text-white">
          <p className="text-xl md:text-3xl font-semibold flex">
            {movie.name} {movie.time.year}
          </p>
          <div className="flex w-52 md:w-full  flex-col mt-5 gap-1 ">
            {indicators.map((ind, i) => (
              <div key={i} className="flex h-4  items-center justify-between">
                <p className="text-xs ">{ind.title}</p>{" "}
                <div className={`w-3 h-3 ${ind.colorClass}`}></div>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full h-[480px] flex flex-col justify-center items-center">
          <div className="grid grid-cols-8 gap-3">
            {movie.seats.map((item, i) => (
              <Seat
                key={i}
                number={item.number}
                isAvailable={item.isAvailable}
                onSeatHold = {handleSeatHold}
                onSeatRelease={handleSeatRelease}
                isHeld = {heldSeats.includes(item.number)}
              />
            ))}
          </div>
          <div className="mt-5 flex w-40 md:w-[500px] h-4 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
        </div>

        <div className="flex flex-col h-20 justify-center mt-4 w-full md:w-120 gap-5 text-sm  text-black dark:text-white">
          <p>Date : {movie.time.date}</p>
          <div className="flex gap-2 text-sm md:text-base items-center">
            <p>Select show time</p>
            <select
              className="focus:outline-none border border-red-500 text-xs px-4 py-1 rounded-lg"
              onChange={(e) => setSelectedShow(e.target.value)}
            >
              <option value="" hidden className="text-xs hover:bg-red-400">
                choose
              </option>
              {movie.time.showTime.map((show, i) => (
                <option
                  className="text-xs hover:bg-red-400 dark:bg-neutral-950 bg-white"
                  key={i}
                  value={show}
                >
                  {show}
                </option>
              ))}
            </select>
          </div>

          <div className="flex w-full items-center text-sm md:text-base">
            Ticket price :
            <span className="text-green-500 pl-2">
              {currency}
              {ticketPrice()}/-
            </span>
          </div>
          <Button onClick={handleClick}>Confirm seats</Button>
        </div>
      </div>
    </div>
  );
};

export default SelectSeat;
