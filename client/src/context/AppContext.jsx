import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;
axios.defaults.withCredentials = true;

const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const Navigate = useNavigate();
  const currency = import.meta.env.VITE_CURRENCY;

  const checkAuth = async () => {
    try {
      const { data } = await axios.get("/api/user/checkauth");
      if (data.success) {
        setauthUser(data.user);
      } else {
        setauthUser(false);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/owner/movieslist");
      if (data.success) {
        setMovies(data.movies);
        setLoading(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
      console.log(error.message);
      setLoading(false);
    }
  };

  const fetchBookings = async () => {
    try {
      const { data } = await axios.get("/api/booking/getbookings");
      if (data.success) {
        setBookings([...data.bookings]);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(data.message);
      console.log(error.message);
    }
  };

  const fetchMyBookings = async () => {
    try {
      const { data } = await axios.get("/api/booking/getmybookings");
      if (data.success) {
        setMyBookings([...data.mybookings]);
      } else {
        toast.error(data.message);
        console.log(data.message);
        return;
      }
    } catch (error) {
      toast.error(error.message);
      console.log(error.message);
      return
    }
  };

  const OwnercheckAuth = async () => {
    try {
      const { data } = await axios.get("/api/owner/ownercheckauth");
      if (data.success) {
        setauthOwner(true);
      } else {
        setauthOwner(false);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const [myBookings, setMyBookings] = useState([]);
  const [movies, setMovies] = useState([]);
  const [authUser, setauthUser] = useState(false);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [showLogin, setShowLogin] = useState(false);
  const [searchQuery, setSearchQuery] = useState({});
  const [bookings, setBookings] = useState([]);
  const [showAnimation, setShowAnimation] = useState(false);
  const [authOwner, setauthOwner] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMovies();
  }, []);

  const value = {
    axios,
    Navigate,
    selectedSeats,
    setSelectedSeats,
    authUser,
    setauthUser,
    setShowLogin,
    showLogin,
    currency,
    setSearchQuery,
    searchQuery,
    checkAuth,
    bookings,
    fetchBookings,
    movies,
    fetchMovies,
    setShowAnimation,
    showAnimation,
    authOwner,
    setauthOwner,
    OwnercheckAuth,
    loading,
    setLoading,
    fetchMyBookings,
    myBookings,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
export const useAppContext = () => {
  return useContext(AppContext);
};
