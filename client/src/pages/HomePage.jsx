import { useEffect, useState } from "react";
import { MovieCardSkeleton, SliderSkeleton, } from "../components/MovieCardSkeleton";
import { useAppContext } from "../context/AppContext";
import MovieCard from "../components/MovieCard";
import Slider from "../components/Slider";
import SearchMovie from "../components/SearchMovie";


const HomePage = () => {
  const { searchQuery, movies, loading } = useAppContext();
  const [filteredMovies, setFilteredMovies] = useState([]);

  useEffect(() => {
    if (searchQuery.length > 0) {
      setFilteredMovies(
        movies.filter((movie) =>
          movie.name.toLowerCase().includes(searchQuery.toLowerCase()),
        ),
      );
    } else {
      setFilteredMovies(movies);
    }
  }, [searchQuery, movies]);

  return (
    <div className="w-full h-auto md:px-15 pb-15 ">
      {!loading ? <Slider /> : <SliderSkeleton />}

      <SearchMovie />

      <div className="flex flex-col w-full justify-center items-center mt-10 md:mt-20 mb-8">
        <h1 className="text-xl md:text-3xl  dark:text-white text-black">
          Book Tickets Now
        </h1>
        <div className="w-16 md:w-24 h-0.5 rounded-full bg-red-500 mt-3 md:mt-4"></div>
      </div>

      <div>
        {!loading ? (
          filteredMovies.length > 0 ? (
            <div className="md:px-15 px-5 grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-8 md:mt-3 mt-0">
              {filteredMovies.map((movie, i) => (
                <MovieCard key={i} movie={movie} />
              ))}
            </div>
          ) : (
            <div className="w-full h-80 flex justify-center items-center text-gray-500 ">
              no results
            </div>
          )
        ) : (
          <div className="md:px-15 px-4 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-10">
            {[...Array(8)].map((_, i) => (
              <MovieCardSkeleton key={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
export default HomePage;
