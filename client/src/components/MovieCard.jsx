import { useAppContext } from "../context/AppContext";
import { generateDate } from "../assets/assets";

const MovieCard = ({ movie }) => {
  const { Navigate } = useAppContext();

  return (
    <div
      onClick={() => {
        Navigate(`/showdetails/${movie._id}`);
      }}
      className="group relative h-auto w-42 md:h-110 md:w-60 bg-gray-50 dark:bg-neutral-900 dark:border-none border border-gray-500  shadow-md cursor-pointer hover:scale-105 transition duration-300 rounded-lg"
    >
      <div>
        <img
          src={movie.image[0]}
          alt={movie.name}
          className="h-60 md:h-90 w-full object-cover  transition-transform duration-300 ease-in-out rounded-t-lg"
        />
      </div>

      <div className="px-3 py-2 md:px-5 md:py-4 flex flex-col gap-1  text-black dark:text-white group-hover:text-red-700 group-hover:dark:text-red-500 ">
        <h1 className="text-xs md:text-sm font-semibold">{movie.name}</h1>

        <p className="text-xs md:text-sm ">{generateDate({ movie })}</p>
      </div>
    </div>
  );
};

export default MovieCard;
