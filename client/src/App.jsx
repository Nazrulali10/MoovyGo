import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { useAppContext } from "./context/AppContext";
import { SuccessAnimation } from "./components/animation/Animation";
import HomePage from "./pages/HomePage";
import NavigationBar from "./components/NavigationBar";
import Footer from "./components/Footer";
import ShowDetails from "./pages/ShowDetails";
import SelectSeat from "./pages/SelectSeat";
import Ticket from "./pages/Ticket";
import Login from "./components/Login";
import OwnerDashboard from "./pages/owner/OwnerDashboard";
import Bookings from "./pages/owner/Bookings";
import UpdateMovie from "./pages/owner/UpdateMovie";
import AddMovie from "./pages/owner/AddMovie";
import ScrollToTop from "./components/ScrollToTop";
import OwnerLogin from "./pages/owner/OwnerLogin";
import MyBookings from "./pages/MyBookings";

const App = () => {
  const { showLogin, checkAuth, showAnimation, OwnercheckAuth, authOwner } =
    useAppContext();
  const isOwner = useLocation().pathname.includes("owner");

  useEffect(() => {
    alert("Note: This project is hosted on a free-tier server. It may take up to 1 minute to start on your first visit. Thanks for your patience!");
    checkAuth();
    OwnercheckAuth();
  }, []);

  return (
    <div className="comfortaa bg-white dark:bg-neutral-950">
      {isOwner ? null : <NavigationBar />}
      <Toaster position="top-center" containerStyle={{ top: "16px" }} />

      {showLogin ? <Login /> : null}
      {showAnimation && <SuccessAnimation />}
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/mybookings" element={<MyBookings />} />
        <Route path="/showdetails/:id" element={<ShowDetails />} />
        <Route path="/showdetails/:id/selectseat" element={<SelectSeat />} />
        <Route path="/ticket/:id" element={<Ticket />} />

        <Route
          path="/owner"
          element={authOwner ? <OwnerDashboard /> : <OwnerLogin />}
        >
          <Route index element={<AddMovie />} />
          <Route path="updatemovie" element={<UpdateMovie />} />
          <Route path="bookings" element={<Bookings />} />
        </Route>
      </Routes>

      {isOwner ? null : <Footer />}
    </div>
  );
};
export default App;
