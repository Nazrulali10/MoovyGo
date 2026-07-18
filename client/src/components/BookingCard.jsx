const BookingCard = ({ booking }) => {
  return (
    <div className="flex flex-col ">
    <div className="flex gap-2 p-4 md:p-6 w-full rounded-t-2xl md:w-160 dark:bg-neutral-800 bg-white shadow-md  md:text-base text-sm">
      <div className="w-40 h-40">
         <img
        className="w-40 h-40 md:w-40 md:h-40 rounded-3xl object-cover "
        src={booking.movie.image[0]}
        alt="image"
      />
      </div>
     
      <div className="flex flex-col p-2 md:p-4 gap-2 text-black dark:text-white tracking-wider w-full">
        <p>
          Name: <span className="text-red-400">{booking.userId.name}</span>
        </p>
        <p>
          Movie : <span className="text-red-400">{booking.movie.name}</span>
        </p>
        <p>
          Timing :{" "}
          <span className="text-red-400">
            {booking.time} {booking.date}
          </span>
        </p>
        <div className="flex gap-2 justify-end">
          <p>
            Screen : <span className="text-red-400">{booking.screen}</span>
          </p>
          <p>
            Seats :{" "}
            <span className="text-red-400">{booking.seats.join(",")}</span>
          </p>
        </div>
      </div>
    </div>
    <div >
      <div className="bg-red-500 min-h-1"></div>
      <div className="bg-white dark:bg-neutral-800 min-h-2"></div>
    </div>
    </div>
  );
};

export default BookingCard;
