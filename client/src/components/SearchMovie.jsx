import { Search } from "lucide-react";
import { useAppContext } from "../context/AppContext";

const SearchMovie = () => {
  const { setSearchQuery } = useAppContext();
  const handleChange = (e) => {
    setSearchQuery(e.target.value);
  };
  return (
    <div className="w-full flex flex-col items-center mt-10 gap-4">
      <h1 className="text-black dark:text-white md:text-2xl text-xl">
        Search Movies
      </h1>
      <div className="relative">
        <span className="absolute inset-y-0 left-0 flex items-center px-3 dark:text-white text-gray-400">
          <Search size={16} />
        </span>

        <input
          type="text"
          onChange={handleChange}
          className="w-68 md:w-96 px-10 py-1  md:py-2 text-base text-gray-700 dark:text-white bg-white dark:bg-neutral-950 border border-red-500 dark:border-red-500 rounded-full focus:outline-none "
          placeholder="Search"
        />
      </div>
    </div>
  );
};

export default SearchMovie;
