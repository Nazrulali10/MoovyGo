import { useParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { Armchair } from "lucide-react";
import toast from "react-hot-toast";
import MovieCard from "../components/MovieCard";
import Button from "../components/ui/Button";

const ShowDetails = () => {
  const { id } = useParams();
  const { Navigate, movies } = useAppContext();
  const movie = movies.find((movie) => movie._id === id);

  const handleClick = () => {
    try {
      Navigate(`/showdetails/${id}/selectseat`);
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="w-full px-5 md:px-35">
      <div className="flex flex-col gap-4 mb-5 md:mb-40">
        <div className="relative w-full h-[300px] md:h-[400px]">
          <img
            src={movie.image[0]}
            className="absolute inset-0 w-full h-full object-cover filter brightness-30"
            alt="Background"
          />

          <div className="relative z-10 flex flex-col items-center justify-end  h-full px-4 pb-6 md:pb-10">
            <img
              src={movie.image[1]}
              alt={movie.name}
              className="w-full h-40 md:w-60 md:h-64 object-cover rounded-xl shadow-lg "
            />

            <p className="text-white font-semibold text-xl md:text-3xl mt-4">
              {movie.name}
            </p>
            <p className="text-white text-sm md:text-base">{movie.time.year}</p>
            <p className="text-gray-300 text-sm">{movie.genre}</p>
          </div>
        </div>

        <div className="flex flex-col mt-5">
          <p className="text-2xl  md:text-3xl text-red-500 dark:text-white ">
            About movie :
          </p>
          <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base mt-1 md:mt-4 leading-wider tracking-wider">
            {movie.description}
          </p>
        </div>

        <p className="text-2xl md:text-3xl text-black dark:text-white mt-10">
          Cast
        </p>

        <div className="grid grid-cols-2 md:grid-cols-5 md:px-30 items-center w-full justify-between gap-5 md:gap-1">
          {movie.cast.map((item, i) => (
            <div key={i} className="flex w-full flex-col items-center gap-2">
              <img
                className=" rounded-full h-30 w-30 object-cover object-center border border-gray-400 dark:border-none"
                src={item}
              />
              <p className=" text-xs md:text-sm dark:text-white text-black">
                {movie.castnames[i]}
              </p>
            </div>
          ))}
        </div>

        <div className="w-full flex items-center justify-center mt-10">
          <Button onClick={handleClick}>
            Select Seats <Armchair strokeWidth={1} size={20} />
          </Button>
        </div>

        <p className="text-2xl md:text-3xl flex font-bold mt-10 text-black dark:text-white">
          Similiar Movies
        </p>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-8 md:mt-3 mt-0">
          {movies
            .filter((FilteredMovies) => FilteredMovies.genre === movie.genre)
            .slice(0, 5)
            .map((item, i) => (
              <MovieCard key={i} movie={item} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default ShowDetails;
