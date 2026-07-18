import { ChartNoAxesGantt } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { useState } from "react";
import ToggleTheme from "./ToggleTheme";
import toast from "react-hot-toast";
import LogButton from "./ui/LogButton";

const NavigationBar = () => {
  const [isMenuopen, setIsMenuopen] = useState(false);
  const { setShowLogin, authUser, axios, setauthUser } = useAppContext();

  const handleclick = async () => {
    try {
      const { data } = await axios.get("/api/user/logout");
      if (data.success) {
        toast.success(data.message);
        setauthUser(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  return (
    <div>
      <nav className="relative bg-white dark:bg-neutral-950 shadow-md w-full h-20 flex justify-between px-5 md:px-30 items-center">
        <div className="flex items-center gap-2">
          <div
            onClick={() => setIsMenuopen(!isMenuopen)}
            className="dark:text-white text-gray-500 md:hidden flex"
          >
            <ChartNoAxesGantt />
          </div>
          <NavLink to="/">
            <h1 className="text-black font-medium dark:text-white text-2xl md:text-3xl">
              Moovy<span className="text-red-500">Go</span>
            </h1>
          </NavLink>
          <div className="hidden md:flex">
            <ToggleTheme />
          </div>
        </div>
        <div className="items-center  md:flex hidden gap-8 ">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-sm transition-colors duration-200 text-red-500 dark:text-red-500"
                : "text-sm transition-colors duration-200 text-gray-700 dark:text-white"
            }
          >
            All Shows
          </NavLink>

          {authUser && <NavLink
            to="/mybookings"
            className={({ isActive }) =>
              isActive
                ? "text-sm transition-colors duration-200 text-red-500 dark:text-red-500"
                : "text-sm transition-colors duration-200 text-gray-700 dark:text-white"
            }
          >
            My Bookings
          </NavLink>}

          {authUser ? (
            <LogButton
              onClick={handleclick}
              className=" rounded-full md:flex hidden border border-gray-400 px-4 md:px-4 py-2 text-black text-xs md:text-sm dark:text-white  dark:hover:bg-white dark:hover:text-black transition duration-300"
            >
              Logout
            </LogButton>
          ) : (
            <LogButton
              onClick={() => setShowLogin(true)}
              className=" rounded-full md:flex hidden border border-gray-400 px-4 md:px-4 py-2 text-black text-xs md:text-sm dark:text-white  dark:hover:bg-white dark:hover:text-black transition duration-300"
            >
              Login
            </LogButton>
          )}
        </div>
      </nav>
      <div
        className={`md:hidden fixed h-screen w-full dark:bg-neutral-950 bg-white z-30 transition-all px-8 py-8  gap-3 duration-500 transform ${isMenuopen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex flex-col gap-4">
          <NavLink
            onClick={() => setIsMenuopen(false)}
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-sm transition-colors duration-200 text-red-500 dark:text-red-500"
                : "text-sm transition-colors duration-200 text-gray-700 dark:text-white"
            }
          >
            All Shows
          </NavLink>

          {authUser && (
            <NavLink
              onClick={() => setIsMenuopen(false)}
              to="/mybookings"
              className={({ isActive }) =>
                isActive
                  ? "text-sm transition-colors duration-200 text-red-500 dark:text-red-500"
                  : "text-sm transition-colors duration-200 text-gray-700 dark:text-white"
              }
            >
              My Bookings
            </NavLink>
          )}
          <div className="flex w-full items-center gap-2">
            <p className="flex text-sm dark:text-white text-black">
              Switch theme
            </p>
            <ToggleTheme />
          </div>

          {authUser ? (
            <button
              onClick={handleclick}
              className="w-18 flex rounded-full border border-gray-400 px-4 md:px-6 py-2 text-black text-xs md:text-sm dark:text-white  dark:hover:bg-white dark:hover:text-black transition duration-300"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => setShowLogin(true)}
              className="flex w-18 rounded-full border border-gray-400 px-4 md:px-6 py-2 text-black text-xs md:text-sm dark:text-white dark:hover:bg-white dark:hover:text-black transition duration-300"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default NavigationBar;
